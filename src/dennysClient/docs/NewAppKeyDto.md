# NewAppKeyDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [default to undefined]
**owner** | **string** |  | [default to undefined]
**scopes** | [**Array&lt;Scope&gt;**](Scope.md) | Defaults to every &#x60;*:read&#x60; scope. &#x60;admin&#x60; can\&#39;t be granted. | [optional] [default to undefined]
**rateLimitPerMin** | **number** |  | [optional] [default to 60]
**firstParty** | **boolean** |  | [optional] [default to false]
**expiresAt** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { NewAppKeyDto } from './api';

const instance: NewAppKeyDto = {
    name,
    owner,
    scopes,
    rateLimitPerMin,
    firstParty,
    expiresAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
