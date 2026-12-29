# AuthApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**changePassword**](#changepassword) | **POST** /auth/password | Change your password|
|[**login**](#login) | **POST** /auth/login | Sign in|
|[**logout**](#logout) | **POST** /auth/logout | Sign out|
|[**me**](#me) | **GET** /auth/me | Who am I|

# **changePassword**
> changePassword(changePasswordDto)

Requires: a session  Checks the current password, then sets the new one (8-128 characters). Every other session of yours is signed out; this one stays signed in. Limited to 5 attempts a minute per address. 

### Example

```typescript
import {
    AuthApi,
    Configuration,
    ChangePasswordDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let changePasswordDto: ChangePasswordDto; //

const { status, data } = await apiInstance.changePassword(
    changePasswordDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **changePasswordDto** | **ChangePasswordDto**|  | |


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
|**204** | Password changed. |  -  |
|**400** | The new password is not 8-128 characters. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **login**
> login(loginDto)

Requires: nothing (public)  Starts a session and sets it in the `dennys_session` cookie. The cookie is HttpOnly, so scripts never see it; the browser sends it on every later call. Limited to 5 attempts a minute per address. 

### Example

```typescript
import {
    AuthApi,
    Configuration,
    LoginDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let loginDto: LoginDto; //

const { status, data } = await apiInstance.login(
    loginDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginDto** | **LoginDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Signed in. The response sets the session cookie. |  * Set-Cookie -  <br>  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **logout**
> logout()

Requires: a session  Ends this session and clears its cookie. 

### Example

```typescript
import {
    AuthApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.logout();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Signed out. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **me**
> MeDto me()

Requires: a session  The signed-in user with their roles and the scopes those roles grant. 

### Example

```typescript
import {
    AuthApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.me();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**MeDto**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The signed-in user. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

