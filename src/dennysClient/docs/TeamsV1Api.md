# TeamsV1Api

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addPlayerToTeam**](#addplayertoteam) | **POST** /api/v1/team/{teamId}/players | Add a player to a team\&#39;s roster in an event|
|[**addTeam**](#addteam) | **POST** /api/v1/team | Create a new team|
|[**getPlayersOnTeam**](#getplayersonteam) | **GET** /api/v1/team/{teamId}/players | Get a team with its roster in one event|
|[**getTeamById**](#getteambyid) | **GET** /api/v1/team/{teamId} | Get a team by ID|
|[**getTeamHistory**](#getteamhistory) | **GET** /api/v1/team/{teamId}/history | Get a team\&#39;s history across events|
|[**getTeams**](#getteams) | **GET** /api/v1/team | Get all teams|
|[**patchTeam**](#patchteam) | **PATCH** /api/v1/team/{teamId} | Patch a team\&#39;s data.|
|[**removePlayerFromTeam**](#removeplayerfromteam) | **DELETE** /api/v1/team/{teamId}/players/{playerId} | Remove a player from a team\&#39;s roster in an event|

# **addPlayerToTeam**
> TeamWithPlayersDto addPlayerToTeam(teamPlayerLinkRequestDto)

Requires: `teams:write`

### Example

```typescript
import {
    TeamsV1Api,
    Configuration,
    TeamPlayerLinkRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let teamId: number; // (default to undefined)
let teamPlayerLinkRequestDto: TeamPlayerLinkRequestDto; //

const { status, data } = await apiInstance.addPlayerToTeam(
    teamId,
    teamPlayerLinkRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **teamPlayerLinkRequestDto** | **TeamPlayerLinkRequestDto**|  | |
| **teamId** | [**number**] |  | defaults to undefined|


### Return type

**TeamWithPlayersDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Player added |  -  |
|**400** | &#x60;eventId&#x60; is missing or not a number |  -  |
|**404** | Team or player not found, or the team is not in the event |  -  |
|**409** | Invalid resource state  Possible reasons: - &#x60;ALREADY_ROSTERED&#x60;: the player is on a roster in this event group. Remove them from it first. - &#x60;RETURNING_PLAYER&#x60;: the player left this team for another one earlier in this event group.  |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addTeam**
> TeamDto addTeam(newTeamDto)

Requires: `teams:write`

### Example

```typescript
import {
    TeamsV1Api,
    Configuration,
    NewTeamDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let newTeamDto: NewTeamDto; //New team details

const { status, data } = await apiInstance.addTeam(
    newTeamDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **newTeamDto** | **NewTeamDto**| New team details | |


### Return type

**TeamDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Team created |  -  |
|**400** | Invalid input |  -  |
|**404** | Event not found |  -  |
|**409** | Another team already has this name, ignoring case |  -  |
|**422** | Validation exception |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlayersOnTeam**
> TeamWithPlayersDto getPlayersOnTeam()

Requires: `teams:read`

### Example

```typescript
import {
    TeamsV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let teamId: number; //ID of the team (default to undefined)
let eventId: number; //The event whose roster this is about (default to undefined)

const { status, data } = await apiInstance.getPlayersOnTeam(
    teamId,
    eventId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **teamId** | [**number**] | ID of the team | defaults to undefined|
| **eventId** | [**number**] | The event whose roster this is about | defaults to undefined|


### Return type

**TeamWithPlayersDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Players on the team |  -  |
|**400** | &#x60;eventId&#x60; is missing or not a number |  -  |
|**404** | Team not found, or not in the event |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTeamById**
> TeamDto getTeamById()

Requires: `teams:read`

### Example

```typescript
import {
    TeamsV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let teamId: number; //ID of the team (default to undefined)

const { status, data } = await apiInstance.getTeamById(
    teamId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **teamId** | [**number**] | ID of the team | defaults to undefined|


### Return type

**TeamDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Team found |  -  |
|**404** | Team not found |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTeamHistory**
> Array<HistoryEntryDto> getTeamHistory()

Requires: `teams:read`  One entry per event the team entered, with everyone ever on its roster and all its series. `joinedAt` and `leftAt` are null on the entry. 

### Example

```typescript
import {
    TeamsV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let teamId: number; // (default to undefined)

const { status, data } = await apiInstance.getTeamHistory(
    teamId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **teamId** | [**number**] |  | defaults to undefined|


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
|**200** | The team\&#39;s history, newest event first |  -  |
|**404** | Team not found |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTeams**
> Array<TeamDto> getTeams()

Requires: `teams:read`

### Example

```typescript
import {
    TeamsV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let name: string; //Filter teams matching this name. Partial completions are allowed. (optional) (default to undefined)

const { status, data } = await apiInstance.getTeams(
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | Filter teams matching this name. Partial completions are allowed. | (optional) defaults to undefined|


### Return type

**Array<TeamDto>**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | List of teams |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **patchTeam**
> TeamDto patchTeam(patchTeamDto)

Requires: `teams:write`

### Example

```typescript
import {
    TeamsV1Api,
    Configuration,
    PatchTeamDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let teamId: number; //ID of the team to update (default to undefined)
let patchTeamDto: PatchTeamDto; //Fields to update for the team

const { status, data } = await apiInstance.patchTeam(
    teamId,
    patchTeamDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchTeamDto** | **PatchTeamDto**| Fields to update for the team | |
| **teamId** | [**number**] | ID of the team to update | defaults to undefined|


### Return type

**TeamDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Team updated |  -  |
|**400** | Invalid input |  -  |
|**404** | Team not found |  -  |
|**409** | Another team already has this name, ignoring case |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |
|**0** | Unexpected error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **removePlayerFromTeam**
> TeamWithPlayersDto removePlayerFromTeam()

Requires: `teams:write`  The player\'s time on the roster is kept as history. 

### Example

```typescript
import {
    TeamsV1Api,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamsV1Api(configuration);

let teamId: number; // (default to undefined)
let playerId: number; // (default to undefined)
let eventId: number; //The event whose roster this is about (default to undefined)

const { status, data } = await apiInstance.removePlayerFromTeam(
    teamId,
    playerId,
    eventId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **teamId** | [**number**] |  | defaults to undefined|
| **playerId** | [**number**] |  | defaults to undefined|
| **eventId** | [**number**] | The event whose roster this is about | defaults to undefined|


### Return type

**TeamWithPlayersDto**

### Authorization

[cookieAuth](../README.md#cookieAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Player removed |  -  |
|**400** | &#x60;eventId&#x60; is missing or not a number |  -  |
|**404** | Team or player not found, or the player is not on this roster |  -  |
|**401** | No credential, or a session or key that is wrong, expired or revoked. Past 30 of these a minute from one address, the answer is 429 instead.  |  -  |
|**403** | The credential is valid but lacks the scope this operation requires. |  -  |
|**429** | Rate limited. Retry after the number of seconds in &#x60;Retry-After&#x60;. |  * Retry-After -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

