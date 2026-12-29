# AdminUsersApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createUser**](#createuser) | **POST** /admin/users | Create a user|
|[**listUsers**](#listusers) | **GET** /admin/users | List users|
|[**patchUser**](#patchuser) | **PATCH** /admin/users/{userId} | Change a user\&#39;s roles or active status|
|[**resetUserPassword**](#resetuserpassword) | **POST** /admin/users/{userId}/password | Set a temporary password|

# **createUser**
> UserDto createUser(newUserDto)

Requires: `admin`, with a session  The password must be 8-128 characters, and the user needs at least one role. 

### Example

```typescript
import {
    AdminUsersApi,
    Configuration,
    NewUserDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminUsersApi(configuration);

let newUserDto: NewUserDto; //

const { status, data } = await apiInstance.createUser(
    newUserDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **newUserDto** | **NewUserDto**|  | |


### Return type

**UserDto**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | The new user. |  -  |
|**400** | A bad password, an unknown role, or no roles. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**409** | The username is taken. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listUsers**
> Array<UserDto> listUsers()

Requires: `admin`, with a session

### Example

```typescript
import {
    AdminUsersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminUsersApi(configuration);

const { status, data } = await apiInstance.listUsers();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<UserDto>**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Every user. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **patchUser**
> UserDto patchUser(patchUserDto)

Requires: `admin`, with a session  Only the fields given change. Deactivating a user signs them out everywhere. Admins can\'t change their own roles or deactivate themselves. 

### Example

```typescript
import {
    AdminUsersApi,
    Configuration,
    PatchUserDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminUsersApi(configuration);

let userId: number; // (default to undefined)
let patchUserDto: PatchUserDto; //

const { status, data } = await apiInstance.patchUser(
    userId,
    patchUserDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchUserDto** | **PatchUserDto**|  | |
| **userId** | [**number**] |  | defaults to undefined|


### Return type

**UserDto**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The user after the change. |  -  |
|**400** | No roles, or an Admin changing themselves. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**404** | User not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resetUserPassword**
> resetUserPassword(setPasswordDto)

Requires: `admin`, with a session  Sets a temporary password (8-128 characters) and signs the user out everywhere. 

### Example

```typescript
import {
    AdminUsersApi,
    Configuration,
    SetPasswordDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminUsersApi(configuration);

let userId: number; // (default to undefined)
let setPasswordDto: SetPasswordDto; //

const { status, data } = await apiInstance.resetUserPassword(
    userId,
    setPasswordDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **setPasswordDto** | **SetPasswordDto**|  | |
| **userId** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Password set. |  -  |
|**400** | The password is not 8-128 characters. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**404** | User not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

