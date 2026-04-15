// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title DiplomaVerification
 * @dev Blockchain-based diploma and certificate verification system
 * @notice This contract manages certificate issuance, verification, and access control
 */

contract DiplomaVerification is AccessControl, Pausable, ReentrancyGuard {
    using Counters for Counters.Counter;

    // Role definitions
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    bytes32 public constant ISSUER_ROLE = keccak256("ISSUER_ROLE");

    // Counters
    Counters.Counter private _certificateIdCounter;
    Counters.Counter private _courseIdCounter;

    // Data structures
    struct Certificate {
        uint256 id;
        address issuer;
        address student;
        bytes32 certificateHash;
        string ipfsHash;
        uint256 courseId;
        uint256 issuedAt;
        bool revoked;
        uint256 completionScore;
    }

    struct Issuer {
        address issuerAddress;
        string institutionName;
        string institutionId;
        uint256 registeredAt;
        bool isActive;
    }

    struct CourseCompletion {
        uint256 courseId;
        string courseName;
        uint256 completionDate;
        uint256 score;
        bytes32 transcriptHash;
    }

    struct AccessPermission {
        address viewer;
        uint256 expiresAt;
        bool isActive;
    }

    // Mappings
    mapping(uint256 => Certificate) public certificates;
    mapping(address => Issuer) public issuers;
    mapping(uint256 => CourseCompletion) public courseCompletions;
    mapping(uint256 => AccessPermission[]) public certificateAccessPermissions;
    mapping(address => uint256[]) public studentCertificates;
    mapping(address => bool) public registeredIssuers;
    mapping(uint256 => mapping(address => bool)) public certificateAccessByAddress;

    // Events
    event IssuerRegistered(
        address indexed issuerAddress,
        string institutionName,
        string institutionId
    );

    event CertificateIssued(
        uint256 indexed certificateId,
        address indexed issuer,
        address indexed student,
        bytes32 certificateHash,
        string ipfsHash,
        uint256 issuedAt
    );

    event CertificateRevoked(uint256 indexed certificateId, address indexed issuer);

    event CertificateVerified(
        uint256 indexed certificateId,
        address indexed verifier,
        bool isValid
    );

    event ViewerAccessGranted(
        uint256 indexed certificateId,
        address indexed student,
        address indexed viewer,
        uint256 expiresAt
    );

    event ViewerAccessRevoked(
        uint256 indexed certificateId,
        address indexed student,
        address indexed viewer
    );

    event CourseCompletionRecorded(
        uint256 indexed courseId,
        address indexed student,
        string courseName,
        uint256 score
    );

    event IssuerDeactivated(address indexed issuerAddress);

    // Modifiers
    modifier onlyAdmin() {
        require(hasRole(ADMIN_ROLE, msg.sender), "Must have admin role");
        _;
    }

    modifier onlyIssuer() {
        require(hasRole(ISSUER_ROLE, msg.sender), "Must have issuer role");
        _;
    }

    modifier certificateExists(uint256 _certificateId) {
        require(_certificateId > 0 && _certificateId <= _certificateIdCounter.current(), "Certificate does not exist");
        _;
    }

    modifier onlyValidIssuer(address _issuer) {
        require(registeredIssuers[_issuer], "Issuer not registered");
        require(issuers[_issuer].isActive, "Issuer is not active");
        _;
    }

    // Constructor
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);
    }

    /**
     * @dev Register a university or institution as certificate issuer
     * @param _issuerAddress Address of the issuer
     * @param _institutionName Name of the institution
     * @param _institutionId Unique institution identifier
     */
    function registerIssuer(
        address _issuerAddress,
        string calldata _institutionName,
        string calldata _institutionId
    ) external onlyAdmin {
        require(_issuerAddress != address(0), "Invalid issuer address");
        require(bytes(_institutionName).length > 0, "Institution name required");
        require(bytes(_institutionId).length > 0, "Institution ID required");
        require(!registeredIssuers[_issuerAddress], "Issuer already registered");

        issuers[_issuerAddress] = Issuer(
            _issuerAddress,
            _institutionName,
            _institutionId,
            block.timestamp,
            true
        );

        registeredIssuers[_issuerAddress] = true;
        _grantRole(ISSUER_ROLE, _issuerAddress);

        emit IssuerRegistered(_issuerAddress, _institutionName, _institutionId);
    }

    /**
     * @dev Deactivate an issuer account
     * @param _issuerAddress Address of the issuer to deactivate
     */
    function deactivateIssuer(address _issuerAddress) external onlyAdmin {
        require(registeredIssuers[_issuerAddress], "Issuer not registered");
        require(issuers[_issuerAddress].isActive, "Issuer already inactive");

        issuers[_issuerAddress].isActive = false;
        _revokeRole(ISSUER_ROLE, _issuerAddress);

        emit IssuerDeactivated(_issuerAddress);
    }

    /**
     * @dev Issue a new certificate to a student
     * @param _student Address of the student
     * @param _certificateHash Hash of the certificate data
     * @param _ipfsHash IPFS hash of the certificate PDF
     * @param _courseId ID of the course being completed
     * @return certificateId The ID of the issued certificate
     */
    function issueCertificate(
        address _student,
        bytes32 _certificateHash,
        string calldata _ipfsHash,
        uint256 _courseId
    ) external onlyIssuer onlyValidIssuer(msg.sender) whenNotPaused returns (uint256) {
        require(_student != address(0), "Invalid student address");
        require(_certificateHash != bytes32(0), "Invalid certificate hash");
        require(bytes(_ipfsHash).length > 0, "IPFS hash required");

        _certificateIdCounter.increment();
        uint256 certificateId = _certificateIdCounter.current();

        certificates[certificateId] = Certificate(
            certificateId,
            msg.sender,
            _student,
            _certificateHash,
            _ipfsHash,
            _courseId,
            block.timestamp,
            false,
            0
        );

        studentCertificates[_student].push(certificateId);

        emit CertificateIssued(
            certificateId,
            msg.sender,
            _student,
            _certificateHash,
            _ipfsHash,
            block.timestamp
        );

        return certificateId;
    }

    /**
     * @dev Revoke a certificate
     * @param _certificateId ID of the certificate to revoke
     */
    function revokeCertificate(uint256 _certificateId) 
        external 
        certificateExists(_certificateId) 
        nonReentrant 
    {
        Certificate storage cert = certificates[_certificateId];
        require(cert.issuer == msg.sender || hasRole(ADMIN_ROLE, msg.sender), 
            "Only issuer or admin can revoke");
        require(!cert.revoked, "Certificate already revoked");

        cert.revoked = true;

        emit CertificateRevoked(_certificateId, msg.sender);
    }

    /**
     * @dev Verify a certificate is valid
     * @param _certificateId ID of the certificate to verify
     * @return isValid True if certificate is valid and not revoked
     */
    function verifyCertificate(uint256 _certificateId)
        external
        certificateExists(_certificateId)
        returns (bool)
    {
        Certificate storage cert = certificates[_certificateId];
        bool isValid = !cert.revoked && registeredIssuers[cert.issuer] && issuers[cert.issuer].isActive;

        // Check if caller has access
        if (msg.sender != cert.student && msg.sender != cert.issuer) {
            require(
                certificateAccessByAddress[_certificateId][msg.sender] && 
                certificateAccessByAddress[_certificateId][msg.sender],
                "No access to verify this certificate"
            );
        }

        emit CertificateVerified(_certificateId, msg.sender, isValid);
        return isValid;
    }

    /**
     * @dev Get complete metadata of a certificate
     * @param _certificateId ID of the certificate
     * @return Certificate struct with all metadata
     */
    function getCertificateMetadata(uint256 _certificateId)
        external
        view
        certificateExists(_certificateId)
        returns (Certificate memory)
    {
        Certificate memory cert = certificates[_certificateId];

        // Check access permissions
        require(
            msg.sender == cert.student ||
            msg.sender == cert.issuer ||
            hasRole(ADMIN_ROLE, msg.sender) ||
            hasViewerAccessInternal(_certificateId, msg.sender),
            "Access denied"
        );

        return cert;
    }

    /**
     * @dev Grant viewer access to a certificate
     * @param _certificateId ID of the certificate
     * @param _viewer Address of the viewer
     * @param _expiresAt Timestamp when access expires
     */
    function grantViewerAccess(
        uint256 _certificateId,
        address _viewer,
        uint256 _expiresAt
    ) external certificateExists(_certificateId) nonReentrant {
        Certificate storage cert = certificates[_certificateId];
        require(msg.sender == cert.student, "Only student can grant access");
        require(_viewer != address(0), "Invalid viewer address");
        require(_expiresAt > block.timestamp, "Expiration must be in future");

        // Check if permission already exists
        bool exists = false;
        for (uint256 i = 0; i < certificateAccessPermissions[_certificateId].length; i++) {
            if (certificateAccessPermissions[_certificateId][i].viewer == _viewer) {
                certificateAccessPermissions[_certificateId][i].expiresAt = _expiresAt;
                certificateAccessPermissions[_certificateId][i].isActive = true;
                exists = true;
                break;
            }
        }

        if (!exists) {
            certificateAccessPermissions[_certificateId].push(
                AccessPermission(_viewer, _expiresAt, true)
            );
        }

        certificateAccessByAddress[_certificateId][_viewer] = true;

        emit ViewerAccessGranted(_certificateId, msg.sender, _viewer, _expiresAt);
    }

    /**
     * @dev Revoke viewer access to a certificate
     * @param _certificateId ID of the certificate
     * @param _viewer Address of the viewer to revoke access from
     */
    function revokeViewerAccess(uint256 _certificateId, address _viewer)
        external
        certificateExists(_certificateId)
        nonReentrant
    {
        Certificate storage cert = certificates[_certificateId];
        require(msg.sender == cert.student, "Only student can revoke access");

        // Mark permission as inactive
        for (uint256 i = 0; i < certificateAccessPermissions[_certificateId].length; i++) {
            if (certificateAccessPermissions[_certificateId][i].viewer == _viewer) {
                certificateAccessPermissions[_certificateId][i].isActive = false;
                break;
            }
        }

        certificateAccessByAddress[_certificateId][_viewer] = false;

        emit ViewerAccessRevoked(_certificateId, msg.sender, _viewer);
    }

    /**
     * @dev Record course completion for a student
     * @param _student Address of the student
     * @param _courseId ID of the course
     * @param _courseName Name of the course
     * @param _score Score/grade for the course
     */
    function recordCourseCompletion(
        address _student,
        uint256 _courseId,
        string calldata _courseName,
        uint256 _score
    ) external onlyIssuer onlyValidIssuer(msg.sender) whenNotPaused {
        require(_student != address(0), "Invalid student address");
        require(_score <= 100, "Score must be <= 100");
        require(bytes(_courseName).length > 0, "Course name required");

        bytes32 transcriptHash = keccak256(
            abi.encodePacked(_student, _courseId, _courseName, _score, block.timestamp)
        );

        courseCompletions[_courseId] = CourseCompletion(
            _courseId,
            _courseName,
            block.timestamp,
            _score,
            transcriptHash
        );

        emit CourseCompletionRecorded(_courseId, _student, _courseName, _score);
    }

    /**
     * @dev Get all certificates for a student
     * @param _student Address of the student
     * @return Array of certificate IDs
     */
    function getStudentCertificates(address _student)
        external
        view
        returns (uint256[] memory)
    {
        require(_student == msg.sender || hasRole(ADMIN_ROLE, msg.sender), 
            "Can only view own certificates");
        return studentCertificates[_student];
    }

    /**
     * @dev Internal function to check if address has viewer access
     * @param _certificateId ID of the certificate
     * @param _viewer Address to check
     * @return true if viewer has active access
     */
    function hasViewerAccessInternal(uint256 _certificateId, address _viewer)
        internal
        view
        returns (bool)
    {
        for (uint256 i = 0; i < certificateAccessPermissions[_certificateId].length; i++) {
            AccessPermission memory perm = certificateAccessPermissions[_certificateId][i];
            if (perm.viewer == _viewer && perm.isActive && perm.expiresAt > block.timestamp) {
                return true;
            }
        }
        return false;
    }

    /**
     * @dev Get viewer access status for a certificate
     * @param _certificateId ID of the certificate
     * @param _viewer Address of the viewer
     * @return hasAccess True if viewer has active access
     * @return expiresAt Timestamp when access expires
     */
    function hasViewerAccess(uint256 _certificateId, address _viewer)
        external
        view
        certificateExists(_certificateId)
        returns (bool hasAccess, uint256 expiresAt)
    {
        for (uint256 i = 0; i < certificateAccessPermissions[_certificateId].length; i++) {
            AccessPermission memory perm = certificateAccessPermissions[_certificateId][i];
            if (perm.viewer == _viewer) {
                return (perm.isActive && perm.expiresAt > block.timestamp, perm.expiresAt);
            }
        }
        return (false, 0);
    }

    /**
     * @dev Pause contract operations (emergency only)
     */
    function pauseContract() external onlyAdmin {
        _pause();
    }

    /**
     * @dev Resume contract operations
     */
    function resumeContract() external onlyAdmin {
        _unpause();
    }

    /**
     * @dev Get total number of certificates issued
     * @return Total certificate count
     */
    function getTotalCertificatesIssued() external view returns (uint256) {
        return _certificateIdCounter.current();
    }

    /**
     * @dev Get issuer information
     * @param _issuerAddress Address of the issuer
     * @return Issuer struct
     */
    function getIssuerInfo(address _issuerAddress)
        external
        view
        returns (Issuer memory)
    {
        require(registeredIssuers[_issuerAddress], "Issuer not found");
        return issuers[_issuerAddress];
    }
}
