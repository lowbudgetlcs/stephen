# HistorySeriesDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**teamIds** | **Array&lt;number&gt;** |  | [default to undefined]
**totalGames** | **number** |  | [default to undefined]
**eventStage** | [**EventStage**](EventStage.md) |  | [default to undefined]
**status** | [**SeriesStatus**](SeriesStatus.md) |  | [default to undefined]
**winnerTeamId** | **number** | The winner, when a result is recorded. Null on a double loss. | [default to undefined]
**doubleLoss** | **boolean** | A loss for both teams with no winner (rulebook §5.5.2). | [default to undefined]
**scheduledAt** | **string** | When the series is scheduled to be played, in UTC. | [default to undefined]
**games** | [**Array&lt;GameDto&gt;**](GameDto.md) |  | [default to undefined]

## Example

```typescript
import { HistorySeriesDto } from './api';

const instance: HistorySeriesDto = {
    id,
    teamIds,
    totalGames,
    eventStage,
    status,
    winnerTeamId,
    doubleLoss,
    scheduledAt,
    games,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
