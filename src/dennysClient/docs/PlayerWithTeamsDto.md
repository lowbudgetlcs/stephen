# PlayerWithTeamsDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**discordId** | **string** | Discord user id. A string, because it exceeds the range JavaScript numbers hold exactly. | [default to undefined]
**accounts** | [**Array&lt;RiotAccountDto&gt;**](RiotAccountDto.md) |  | [optional] [default to undefined]
**teams** | [**Array&lt;TeamDto&gt;**](TeamDto.md) |  | [default to undefined]

## Example

```typescript
import { PlayerWithTeamsDto } from './api';

const instance: PlayerWithTeamsDto = {
    id,
    name,
    discordId,
    accounts,
    teams,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
