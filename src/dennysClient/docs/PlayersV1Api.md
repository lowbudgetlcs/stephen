# PlayersV1Api

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addPlayer**](#addplayer) | **POST** /api/v1/player | Create a new player|
|[**getPlayerById**](#getplayerbyid) | **GET** /api/v1/player/{playerId} | Get player by ID|
|[**getPlayerByIdWithTeams**](#getplayerbyidwithteams) | **GET** /api/v1/player/{playerId}/teams | Get player by ID with teams|
|[**getPlayerHistory**](#getplayerhistory) | **GET** /api/v1/player/{playerId}/history | Get a player\&#39;s history across teams and events|
|[**getPlayers**](#getplayers) | **GET** /api/v1/player | Get all players|
|[**linkAccountToPlayer**](#linkaccounttoplayer) | **POST** /api/v1/player/{playerId}/accounts | Link a Riot account to a player|
|[**patchPlayer**](#patchplayer) | **PATCH** /api/v1/player/{playerId} | Patch a player\&#39;s data|
|[**removeAccountFromPlayer**](#removeaccountfromplayer) | **DELETE** /api/v1/player/{playerId}/accounts/{accountId} | Remove a Riot account from a player|

# **addPlayer**
> PlayerDto addPlayer(newPlayerDto)

Requires: `players:write`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration,
    NewPlayerDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let newPlayerDto: NewPlayerDto; //

const { status, data } = await apiInstance.addPlayer(
    newPlayerDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **newPlayerDto** | **NewPlayerDto**|  | |


### Return type

**PlayerDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Player created |  -  |
|**400** | Malformed request body |  -  |
|**409** | Player name or Discord id already belongs to another player |  -  |
|**422** | Invalid name or Discord id |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlayerById**
> PlayerDto getPlayerById()

Requires: `players:read`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let playerId: number; //ID of the player to retrieve (default to undefined)

const { status, data } = await apiInstance.getPlayerById(
    playerId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **playerId** | [**number**] | ID of the player to retrieve | defaults to undefined|


### Return type

**PlayerDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Player found |  -  |
|**404** | Player not found |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlayerByIdWithTeams**
> PlayerWithTeamsDto getPlayerByIdWithTeams()

Requires: `players:read`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let playerId: number; //ID of the player to retrieve (default to undefined)

const { status, data } = await apiInstance.getPlayerByIdWithTeams(
    playerId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **playerId** | [**number**] | ID of the player to retrieve | defaults to undefined|


### Return type

**PlayerWithTeamsDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Player found |  -  |
|**404** | Player not found |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlayerHistory**
> Array<HistoryEntryDto> getPlayerHistory()

Requires: `players:read`  One entry per stint on a roster, so a mid-season move shows both teams. `series` holds only series the player played in, and `games` only their games. Where Riot match data is missing, they are credited with the team\'s games recorded between `joinedAt` and `leftAt`. 

### Example

```typescript
import {
    PlayersV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let playerId: number; // (default to undefined)

const { status, data } = await apiInstance.getPlayerHistory(
    playerId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **playerId** | [**number**] |  | defaults to undefined|


### Return type

**Array<HistoryEntryDto>**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The player\&#39;s history, newest event first |  -  |
|**404** | Player not found |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlayers**
> Array<PlayerDto> getPlayers()

Requires: `players:read`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let name: string; //Filter players matching this name, ignoring case. Partial completions are allowed. (optional) (default to undefined)

const { status, data } = await apiInstance.getPlayers(
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | Filter players matching this name, ignoring case. Partial completions are allowed. | (optional) defaults to undefined|


### Return type

**Array<PlayerDto>**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | List of all players |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **linkAccountToPlayer**
> PlayerDto linkAccountToPlayer(accountLinkRequestDto)

Requires: `players:write`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration,
    AccountLinkRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let playerId: number; //ID of the player (default to undefined)
let accountLinkRequestDto: AccountLinkRequestDto; //

const { status, data } = await apiInstance.linkAccountToPlayer(
    playerId,
    accountLinkRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountLinkRequestDto** | **AccountLinkRequestDto**|  | |
| **playerId** | [**number**] | ID of the player | defaults to undefined|


### Return type

**PlayerDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Riot account linked to player |  -  |
|**400** | Invalid input |  -  |
|**404** | Player or Riot account not found |  -  |
|**409** | Riot account already assigned to another player |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **patchPlayer**
> PlayerDto patchPlayer(patchPlayerDto)

Requires: `players:write`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration,
    PatchPlayerDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let playerId: number; //ID of the player to patch (default to undefined)
let patchPlayerDto: PatchPlayerDto; //Updated player data

const { status, data } = await apiInstance.patchPlayer(
    playerId,
    patchPlayerDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchPlayerDto** | **PatchPlayerDto**| Updated player data | |
| **playerId** | [**number**] | ID of the player to patch | defaults to undefined|


### Return type

**PlayerDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Player updated |  -  |
|**400** | Malformed request body |  -  |
|**404** | Player not found |  -  |
|**409** | Player name or Discord id already belongs to another player |  -  |
|**422** | Invalid name or Discord id |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **removeAccountFromPlayer**
> PlayerDto removeAccountFromPlayer()

Requires: `players:write`

### Example

```typescript
import {
    PlayersV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PlayersV1Api(configuration);

let playerId: number; //ID of the player (default to undefined)
let accountId: number; //ID of the Riot account to remove (default to undefined)

const { status, data } = await apiInstance.removeAccountFromPlayer(
    playerId,
    accountId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **playerId** | [**number**] | ID of the player | defaults to undefined|
| **accountId** | [**number**] | ID of the Riot account to remove | defaults to undefined|


### Return type

**PlayerDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Riot account removed from player |  -  |
|**404** | Player or account not found |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

