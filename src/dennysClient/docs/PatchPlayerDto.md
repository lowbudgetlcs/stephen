# PatchPlayerDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | New player name (not necessarily a Riot ID) | [optional] [default to undefined]
**discordId** | **string** | Discord user id. A string, because it exceeds the range JavaScript numbers hold exactly. Omit to keep the current value; &#x60;null&#x60; clears it. | [optional] [default to undefined]

## Example

```typescript
import { PatchPlayerDto } from './api';

const instance: PatchPlayerDto = {
    name,
    discordId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
