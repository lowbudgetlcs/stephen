# TeamWithPlayersDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**logo** | **string** |  | [optional] [default to undefined]
**eventId** | **number** | The event this roster belongs to | [default to undefined]
**players** | [**Array&lt;PlayerDto&gt;**](PlayerDto.md) |  | [default to undefined]

## Example

```typescript
import { TeamWithPlayersDto } from './api';

const instance: TeamWithPlayersDto = {
    id,
    name,
    logo,
    eventId,
    players,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
