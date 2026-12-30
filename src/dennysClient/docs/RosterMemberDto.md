# RosterMemberDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**joinedAt** | **string** | Null for a player who played without being on the roster. | [default to undefined]
**leftAt** | **string** | Null while the player is on the roster. | [default to undefined]

## Example

```typescript
import { RosterMemberDto } from './api';

const instance: RosterMemberDto = {
    id,
    name,
    joinedAt,
    leftAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
