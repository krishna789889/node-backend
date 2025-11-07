const AUTH_SUCCESS_MESSAGES = {
    LOGIN_SUCCESS: 'Logged in successfully',
    LOGOUT_SUCCESS: 'Logged out successfully',
    PROFILE_FETCH_SUCCESS: 'Profile details fetched successfully',
    UPDATE_PROFILE_SUCCESS: 'Profile updated successfully',
    REGISTER_SUCCESS: 'Registered successfully',
    BLOCK_USER_ACCOUNT :"Your Account has been blocked. Please contact admin!",
    PASSWORD_NOT_MATCH : "Password not matched!",
    PASSWORD_UPDATED_SUCCESS : "Password updated successfully",
    RESET_PASSWORD_LINK_SUCCESS : "Reset password link has been sent to your email",
    LINK_EXPIRED : "Link has expired",
    PERMISSION_GET_SUCCESSFULLY : "Permission data get successfully",
};

const DASHBOARD_MESSAGES = {
    DASHBOARD_GET_SUCCESS: 'Dashboard data get successfully',
}

const USER_MESSAGES = {
    USER_NOT_FOUND: 'User not found!',
    USER_EXIST: 'User Exist!',
    USER_ALREADY_EXISTING: 'User already exists',
    USER_CREATED_SUCCESS: 'User created successfully',
    USER_UPDATED_SUCCESS: 'User updated successfully',
    USER_DELETED_SUCCESS: 'User deleted successfully',
    USER_GET_SUCCESS: 'User data get successfully',
}

const ROLE_MESSAGES = {
    ROLE_NOT_FOUND: 'Role not found!',
    ROLE_EXIST: 'Role Exist!',
    ROLE_ALREADY_EXISTING: 'Role already exists',
    ROLE_CREATED_SUCCESS: 'Role created successfully',
    ROLE_UPDATED_SUCCESS: 'Role updated successfully',
    ROLE_DELETED_SUCCESS: 'Role deleted successfully',
    ROLE_GET_SUCCESS: 'Role data get successfully',
}

const CUSTOMER_MESSAGES = {
    CUSTOMER_NOT_FOUND: 'Customer not found!',
    CUSTOMER_EXIST: 'Customer Exist!',
    CUSTOMER_ALREADY_EXISTING: 'Customer already exists',
    CUSTOMER_CREATED_SUCCESS: 'Customer created successfully',
    CUSTOMER_UPDATED_SUCCESS: 'Customer updated successfully',
    CUSTOMER_DELETED_SUCCESS: 'Customer deleted successfully',
    CUSTOMER_GET_SUCCESS: 'Customer data get successfully',
}

const CMS_MESSAGES = {
    CMS_NOT_FOUND: 'CMS id not found!',
    CMS_EXIST: 'CMS Exist!',
    CMS_ALREADY_EXISTING: 'CMS already exists',
    CMS_CREATED_SUCCESS: 'CMS created successfully',
    CMS_UPDATED_SUCCESS: 'CMS updated successfully',
    CMS_DELETED_SUCCESS: 'CMS deleted successfully',
    CMS_GET_SUCCESS: 'CMS data get successfully',
}

const EMAIL_MESSAGES = {
    EMAIL_TEMP_NOT_FOUND :"Email Template not found!",
    EMAIL_TEMP_ERROR : "Some thing went wrong!",
    EMAIL_TEMP_EXIST: 'Email Template already exist!',
    EMAIL_TEMP_CREATED_SUCCESS: 'Email Template created successfully',
    EMAIL_TEMP_UPDATED_SUCCESS: 'Email Template updated successfully',
    EMAIL_TEMP_DELETED_SUCCESS: 'Email Template deleted successfully',
    EMAIL_TEMP_DELETED_ERROR: 'Email Template not found',
    EMAIL_TEMP_GET_SUCCESS: 'Email Template data get successfully',

    EMAIL_SERVICE_NOT_FOUND :"Email data not found!",
    EMAIL_SERVICE_EXIST: 'Email data already exist!',
    EMAIL_SERVICE_CREATED_SUCCESS: 'Email data created successfully',
    EMAIL_SERVICE_UPDATED_SUCCESS: 'Email data updated successfully',
    EMAIL_SERVICE_DELETED_SUCCESS: 'Email data deleted successfully',
    EMAIL_SERVICE_GET_SUCCESS: 'Email data get successfully',
}

module.exports = { 
    DASHBOARD_MESSAGES,
    USER_MESSAGES,
    ROLE_MESSAGES,
    AUTH_SUCCESS_MESSAGES,
    CMS_MESSAGES,
    CUSTOMER_MESSAGES,
    EMAIL_MESSAGES
}