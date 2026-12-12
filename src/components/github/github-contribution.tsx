import { format } from 'date-fns'
import { use } from 'react'

import { Spinner } from '../ui/spinner'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'
import { cn } from '../../lib/utils'

import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from './contribution-graph'
import type { Activity } from './contribution-graph'

export const GitHubContributions = ({
  contributions,
  className,
}: {
  contributions: Promise<Activity[]>
  className?: string
}) => {
  const data = use(contributions)

  return (
    <div className={cn('bg-void-black', className)}>
      <ContributionGraph className="py-3" data={data} blockSize={11} blockMargin={3} blockRadius={2}>
        <ContributionGraphCalendar
          className="no-scrollbar [direction:rtl] [&>svg]:[direction:ltr]"
          title="GitHub Contributions"
        >
          {({ activity, dayIndex, weekIndex }) => (
            <Tooltip>
              <TooltipTrigger render={<g />}>
                <ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {activity.count} contribution
                  {activity.count !== 1 ? 's' : null} on {format(new Date(activity.date), 'dd.MM.yyyy')}
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </ContributionGraphCalendar>

        <ContributionGraphFooter>
          <ContributionGraphTotalCount>
            {({ totalCount }) => (
              <div className="font-mono text-fs-10 text-dim-label">
                {totalCount.toLocaleString('en')} contributions in the last year
              </div>
            )}
          </ContributionGraphTotalCount>

          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
    </div>
  )
}

export const GitHubContributionsFallback = () => (
  <div className="flex h-40.5 w-full items-center justify-center">
    <Spinner className="text-dim-label" />
  </div>
)
