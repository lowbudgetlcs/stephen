# AppKeyDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**owner** | **string** | A contact for the App. | [default to undefined]
**scopes** | [**Array&lt;Scope&gt;**](Scope.md) |  | [default to undefined]
**rateLimitPerMin** | **number** |  | [default to undefined]
**firstParty** | **boolean** | First-party keys skip the App bulkhead. | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**expiresAt** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { AppKeyDto } from './api';

const instance: AppKeyDto = {
    id,
    name,
    owner,
    scopes,
    rateLimitPerMin,
    firstParty,
    createdAt,
    expiresAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
