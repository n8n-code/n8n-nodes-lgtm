import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apiRootDescription } from './resources/api-root';
import { projectsDescription } from './resources/projects';
import { analysesDescription } from './resources/analyses';
import { codeReviewsDescription } from './resources/code-reviews';
import { issuesDescription } from './resources/issues';
import { operationsDescription } from './resources/operations';
import { snapshotsDescription } from './resources/snapshots';
import { systemDescription } from './resources/system';
import { queryJobsDescription } from './resources/query-jobs';

export class Lgtm implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Lgtm',
                name: 'N8nDevLgtm',
                icon: { light: 'file:./lgtm.svg', dark: 'file:./lgtm.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'REST API for LGTM provides data for custom workflow integration. Resources:',
                defaults: { name: 'Lgtm' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevLgtmApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "API Root",
					"value": "API Root",
					"description": "The `/` endpoints are used to get information about the API:\n  * [Get the API version number](https://lgtm.com/help/lgtm/api/api-v1#opIdgetVersion) for the LGTM server.\n  * [View the API specification](https://lgtm.com/help/lgtm/api/api-v1#opIdgetSpec) in [OpenAPI format](https://github.com/OAI/OpenAPI-Specification).\n"
				},
				{
					"name": "Projects",
					"value": "Projects",
					"description": "The `/projects` endpoints are used to interact with projects:\n  * [List the projects](https://lgtm.com/help/lgtm/api/api-v1#opIdgetProjects) available to the current user.\n  * Get the latest summary for a specific project [by identifier](https://lgtm.com/help/lgtm/api/api-v1#opIdgetProject), \n  or by [URL identifier](https://lgtm.com/help/lgtm/api/api-v1#opIdgetProjectByUrlIdentifier).\n  * LGTM administrators only, [add projects](https://lgtm.com/help/lgtm/api/api-v1#opIdaddProject) to LGTM.\n"
				},
				{
					"name": "Analyses",
					"value": "Analyses",
					"description": "Most of the `/analyses` endpoints are used to retrieve the results of analyzing a commit:\n  * [Get the *analysis* identifier and results summary for the latest or a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit).\n  * [Get the *commit* identifier and results summary for a specific analysis](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysis).\n  * [Download the full results for a specific analysis](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n\n You can also use this end point to trigger the analysis of a commit that hasn't previously been analyzed.\n For more information, see [Run analysis of a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdrequestAnalysis).\n"
				},
				{
					"name": "Code Reviews",
					"value": "Code Reviews",
					"description": "The `/codereviews` endpoint is used to trigger a patch code review and request the results:\n  * [Trigger the review of a patch](https://lgtm.com/help/lgtm/api/api-v1#opIdrequestReview).\n  * [Get the results of a completed code review](https://lgtm.com/help/lgtm/api/api-v1#opIdgetCodeReview).\n"
				},
				{
					"name": "Issues",
					"value": "Issues",
					"description": ""
				},
				{
					"name": "Operations",
					"value": "Operations",
					"description": "The `/operations` endpoint is used to track the progress of long-running tasks,  for example, code review requests. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation).\n"
				},
				{
					"name": "Snapshots",
					"value": "Snapshots",
					"description": "The `/snapshots` endpoint is used to download databases, representing a snapshot of the code, to analyze in your IDE.  LGTM administrators can also use it to upload externally-built databases to LGTM.\n"
				},
				{
					"name": "System",
					"value": "System",
					"description": "The `/system` endpoint is used to retrieve information about the status of the system: \n  * Get the [system health](https://lgtm.com/help/lgtm/api/api-v1#opIdgetHealth).\n  * LGTM administrators only, get the [list of usage metrics](https://lgtm.com/help/lgtm/api/api-v1#opIdgetMetrics).\n  * LGTM administrators only, get the [values of a given metric](https://lgtm.com/help/lgtm/api/api-v1#opIdgetMetric)\n"
				},
				{
					"name": "Query Jobs",
					"value": "Query Jobs",
					"description": "The `/queryjobs` endpoint is used to run CodeQL queries on LGTM and check their progress.\n  * [Create a new query job](https://lgtm.com/help/lgtm/api/api-v1#opIdcreateQueryJob).\n  * Get an overview of the [progress of the query job](https://lgtm.com/help/lgtm/api/api-v1#opIdgetQueryJob).\n  * Get a [summary of the results](https://lgtm.com/help/lgtm/api/api-v1#opIdgetQueryJobResultsOverview) for the query job.\n  * Download the [results for a specific project](https://lgtm.com/help/lgtm/api/api-v1#opIdgetQueryJobResultsForProject).\n"
				}
			],
			"default": ""
		},
		...apiRootDescription,
		...projectsDescription,
		...analysesDescription,
		...codeReviewsDescription,
		...issuesDescription,
		...operationsDescription,
		...snapshotsDescription,
		...systemDescription,
		...queryJobsDescription
                ],
        };
}
