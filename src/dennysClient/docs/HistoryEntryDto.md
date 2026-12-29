# HistoryEntryDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eventGroup** | [**EventGroupDto**](EventGroupDto.md) | The season. Null when the event isn\&#39;t in an event group. | [default to undefined]
**event** | [**EventDto**](EventDto.md) |  | [default to undefined]
**team** | [**TeamDto**](TeamDto.md) |  | [default to undefined]
**joinedAt** | **string** | When the player joined the team. Null in a team\&#39;s history, and for a player who played without being on the roster.  | [default to undefined]
**leftAt** | **string** | When the player left the team. Null while they are on the roster. | [default to undefined]
**roster** | [**Array&lt;RosterMemberDto&gt;**](RosterMemberDto.md) | Everyone ever on the team in this event, once per stint. | [default to undefined]
**series** | [**Array&lt;HistorySeriesDto&gt;**](HistorySeriesDto.md) |  | [default to undefined]

## Example

```typescript
import { HistoryEntryDto } from './api';

const instance: HistoryEntryDto = {
    eventGroup,
    event,
    team,
    joinedAt,
    leftAt,
    roster,
    series,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
