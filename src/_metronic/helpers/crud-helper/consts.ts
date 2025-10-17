const QUERIES = {
  USERS_LIST: 'users-list',
}

export {QUERIES}
export const CURRENT_PAGE = 1;
export const LIMIT = 10;
export const ISVERIFIED = 'isVerified';
export const ISACTIVE = 'isActive';
export const ISBANNED = 'isBan';
export const WARNING = 'WARNING';
export const BANWARNING = 'banWarning';
export const ISDELETED = 'isDeleted';
export const REQUIRED = 'Field is required.';
export const INVALID_PHONE_NUMBER = 'Phone number must be between 7 to 15 digits.';
export const INVALID_COUNTRY_CODE = 'Invalid country code (e.g., +1).';
export const NAME = 'Name must not exceed 30 characters';
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const phoneRegex = /^\d{7,15}$/;
export const countryCodeRegex = /^\+\d{1,4}$/;
export const EMAIL_ERR = 'Provide a valid email address';
export const ISBLOCKED = "ISBLOCKED";
export const IS_TEST_EVENT = "isTestEvent";
export const PLAN_NAME = "plan_name";
export const IS_TEST_ACCOUNT = "isTestAccount";
export const TEST_EVENT = "Test Event";
export const TEST_ACCOUNT = "Test Account";
export const EDIT = "edit";
export const VERIFICATION = "Verification";
export const BAN_USER = "Ban User";
export const UNBAN_USER = "Unban User";
export const WARNING_TEXT = "Warning";
export const ACCOUNT = "Account";
export const BLOCK = "Block";
export const GENERAL_CONFIRMATION_MESSAGE= "Do you really want to proceed with this action? This action is irreversible.";
export const BAN_CONFIRMATION_MESSAGE= "As an admin, you are about to permanently ban this user due to severe or repeated violations of community guidelines. Once banned, the user will lose all access to their account and will be permanently removed from the platform.";
export const BLOCK_CONFIRMATION_MESSAGE= "As an admin, you are about to block this user due to violations of community guidelines. While blocked, the user will not be able to access their account or interact within the platform.";
export const IS_AFTER_OPENING = "is-after-opening";
export const CLOSING_VALIDATION = "Closing time must be after opening time";
export const DELETE_CNFRM_MESSAGE = "Are you sure you want to delete this option? This action cannot be undone.";
export const IMAGE_BASE_URL = "https://peakup-content.s3.ap-southeast-1.amazonaws.com/"
export const MAX_FILE_SIZE = 100 * 1024; // 100KB

export const GENDER_OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' }
];

export const INVITATION_TYPE_OPTIONS = [
  { value: 'public', label: 'Public' },
  { value: 'private', label: 'Private' },
];

export const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Daily' },
  // { value: 'weekly', label: 'Weekly' },
  // { value: 'custom', label: 'Custom' },
];

export const orderStatuses = [
  "Order placed",
  "On the way",
  "In process",
  "Laundry is cleaned",
  "Completed"
];

// export const BASE = "http://localhost:3000/"
// export const SOCKET_ENDPOINT = "http://localhost:9000"
export const SOCKET_ENDPOINT = "http://13.215.239.139:9000"
