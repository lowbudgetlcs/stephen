# AdminAppKeysApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**changeAppKeyScopes**](#changeappkeyscopes) | **PATCH** /admin/keys/{keyId}/scopes | Add or remove a key\&#39;s scopes|
|[**issueAppKey**](#issueappkey) | **POST** /admin/keys | Issue an App key|
|[**listAppKeys**](#listappkeys) | **GET** /admin/keys | List App keys|
|[**revokeAppKey**](#revokeappkey) | **DELETE** /admin/keys/{keyId} | Revoke an App key|

# **changeAppKeyScopes**
> Array<Scope> changeAppKeyScopes(appKeyScopesPatchDto)

Requires: `admin`, with a session  Applies on the key\'s next request. Repeating a call changes nothing. 

### Example

```typescript
import {
    AdminAppKeysApi,
    Configuration,
    AppKeyScopesPatchDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminAppKeysApi(configuration);

let keyId: number; // (default to undefined)
let appKeyScopesPatchDto: AppKeyScopesPatchDto; //

const { status, data } = await apiInstance.changeAppKeyScopes(
    keyId,
    appKeyScopesPatchDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **appKeyScopesPatchDto** | **AppKeyScopesPatchDto**|  | |
| **keyId** | [**number**] |  | defaults to undefined|


### Return type

**Array<Scope>**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The key\&#39;s full scope list after the change. |  -  |
|**400** | An unknown scope, or &#x60;admin&#x60;. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**404** | No unrevoked key has this id. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **issueAppKey**
> IssuedAppKeyDto issueAppKey(newAppKeyDto)

Requires: `admin`, with a session  The response holds the plaintext `dny_…` key, the only time it\'s shown. Scopes default to every `*:read` and the rate limit to 60 a minute. `admin` can\'t be granted. 

### Example

```typescript
import {
    AdminAppKeysApi,
    Configuration,
    NewAppKeyDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminAppKeysApi(configuration);

let newAppKeyDto: NewAppKeyDto; //

const { status, data } = await apiInstance.issueAppKey(
    newAppKeyDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **newAppKeyDto** | **NewAppKeyDto**|  | |


### Return type

**IssuedAppKeyDto**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | The new key, with its plaintext. |  -  |
|**400** | An unknown scope, &#x60;admin&#x60;, a blank name or owner, a limit below 1, or a past expiry. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listAppKeys**
> Array<AppKeyDto> listAppKeys()

Requires: `admin`, with a session  Keys that haven\'t been revoked, expired ones included. The plaintext key is never returned. 

### Example

```typescript
import {
    AdminAppKeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminAppKeysApi(configuration);

const { status, data } = await apiInstance.listAppKeys();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<AppKeyDto>**

### Authorization

[session](../README.md#session)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Unrevoked keys. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **revokeAppKey**
> revokeAppKey()

Requires: `admin`, with a session  The key gets 401 from its next request. Revoking twice keeps the first time. 

### Example

```typescript
import {
    AdminAppKeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminAppKeysApi(configuration);

let keyId: number; // (default to undefined)

const { status, data } = await apiInstance.revokeAppKey(
    keyId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyId** | [**number**] |  | defaults to undefined|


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
|**204** | Revoked. |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**404** | No key has this id. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

