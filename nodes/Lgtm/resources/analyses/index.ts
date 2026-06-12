import type { INodeProperties } from 'n8n-workflow';

export const analysesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					]
				}
			},
			"options": [
				{
					"name": "Get Analysis",
					"value": "Get Analysis",
					"action": "Get analysis summary",
					"description": "Get a summary of the analysis results for a specific analysis identifier.\n\nTo find the analysis identifier for a commit, use the `/analyses/{project-id}/commits/{commit-id}` endpoint. For more information, see [Get analysis summary for a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit).\n\nThis endpoint reports the commit analyzed and a summary of the results for each language. Alternatively, you can use this identifier to download full details  of all the alerts found by the analysis. For more information, see [Get detailed alert information](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"analysis-id\"]}}"
						}
					}
				},
				{
					"name": "Get Alerts",
					"value": "Get Alerts",
					"action": "Get detailed alert information",
					"description": "Download all the alerts found by an analysis.\nUse the `Accept:` request header to specify the output media type as either CSV or [SARIF](https://lgtm.com/help/lgtm/sarif-results-file): \n\n- `application/sarif+json`: Alerts in SARIF format. If no version is specified the latest supported SARIF version is used.\n- `application/json`: Alerts in SARIF format (*deprecated*). \n  If no version is specified, [SARIF 2.0.0](http://docs.oasis-open.org/sarif/sarif/v2.0/sarif-v2.0.html) \n  is used for backwards compatibility.\n\n- `text/csv`: Alerts in CSV format. The `text/csv` media type has two optional parameters:\n   - `charset`: determines the character encoding of the text, by default UTF-8.\n   - `header`: determines whether a header row with column names is `present` or `absent`.\n      The default value for this parameter is `present`.\n      For example, an Accept header with value `text/csv; header=absent` \n      would result in CSV output without a header row.\n    \n\n\n\nTo find the analysis identifier for a commit, use the `/analyses/{project-id}/commits/{commit-id}`  endpoint. For more information, see [Get analysis summary for a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit). \n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"analysis-id\"]}}/alerts"
						}
					}
				},
				{
					"name": "Request Analysis",
					"value": "Request Analysis",
					"action": "Run analysis of a specific commit",
					"description": "Trigger the analysis of a specific commit to a project. If a previous attempt to analyze that commit failed, this triggers a fresh analysis.  This is supported for all LGTM projects, regardless of repository type or host. The commit must be available in the main repository, but can be on a branch that isn't tracked by LGTM. For both LGTM.com and LGTM Enterprise, you must include an access token with the `analyses:write` scope.\n\nWhen you request the analysis of a commit, the API returns:\n- `operation-id`: used to track the status of the task using the `/operations` endpoint. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation).\n- `status`: initially pending.\n- `task-result`: containing information about the progress and results of the analysis.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/analyses/{{$parameter[\"project-id\"]}}"
						}
					}
				},
				{
					"name": "Get Analysis For Commit",
					"value": "Get Analysis For Commit",
					"action": "Get analysis summary for a specific commit",
					"description": "Get a summary of the analysis results for a specific commit, or the latest commit, to a project. (For projects configured for sparse or upload analysis, only `latest` is supported.) \n\nThis endpoint reports a summary of results for each language, and also the analysis identifier. You can use the analysis identifier to download full details of all the alerts  found by the analysis. For more information, see [Get detailed alert information](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"project-id\"]}}/commits/{{$parameter[\"commit-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /analyses/{analysis-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis"
					]
				}
			}
		},
		{
			"displayName": "Analysis ID",
			"name": "analysis-id",
			"required": true,
			"description": "The analysis identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_access_token",
			"type": "string",
			"default": "",
			"description": "\n\nLGTM Enterprise users need to create and use an access token to authenticate with this API. This is optional for LGTM.com users unless they want to submit a CodeQL query for analysis of one or more projects, or to request the analysis of a patch or commit. LGTM.com users also need an access token to  check on the progress of long running tasks using the `/operations` endpoint.\nLog in to LGTM and use the **Create token** option in your Account settings page. For more detailed information, see [Authentication with the API](https://lgtm.com/help/lgtm/api/authentication-api) and [Managing access tokens](https://lgtm.com/help/lgtm/api/managing-access-tokens).\nIf you include an access token in the header of a request to the API  for data, it must have the scopes required by that endpoint. Access tokens are shown in the examples as: `Authorization: Bearer {access-token}`\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{analysis-id}/alerts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Alerts"
					]
				}
			}
		},
		{
			"displayName": "Analysis ID",
			"name": "analysis-id",
			"required": true,
			"description": "The analysis identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Alerts"
					]
				}
			}
		},
		{
			"displayName": "Sarif Version",
			"name": "sarif-version",
			"description": "The desired version of the SARIF format. Currently supported versions are `1.0.0`, `2.0.0`, and `2.1.0`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sarif-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Alerts"
					]
				}
			}
		},
		{
			"displayName": "Excluded Files",
			"name": "excluded-files",
			"description": "Set `true` to include results in files that are excluded from the output by default. This includes results in test code and generated files. For more information, see [File classification](https://lgtm.com/help/lgtm/file-classification).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "excluded-files",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Alerts"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_access_token",
			"type": "string",
			"default": "",
			"description": "\n\nLGTM Enterprise users need to create and use an access token to authenticate with this API. This is optional for LGTM.com users unless they want to submit a CodeQL query for analysis of one or more projects, or to request the analysis of a patch or commit. LGTM.com users also need an access token to  check on the progress of long running tasks using the `/operations` endpoint.\nLog in to LGTM and use the **Create token** option in your Account settings page. For more detailed information, see [Authentication with the API](https://lgtm.com/help/lgtm/api/authentication-api) and [Managing access tokens](https://lgtm.com/help/lgtm/api/managing-access-tokens).\nIf you include an access token in the header of a request to the API  for data, it must have the scopes required by that endpoint. Access tokens are shown in the examples as: `Authorization: Bearer {access-token}`\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Alerts"
					]
				}
			}
		},
		{
			"displayName": "POST /analyses/{project-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Request Analysis"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "project-id",
			"required": true,
			"description": "The numeric project identifier.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Request Analysis"
					]
				}
			}
		},
		{
			"displayName": "Commit",
			"name": "commit",
			"required": true,
			"description": "The identifier of the commit to analyze.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "commit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Request Analysis"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"description": "The language codes of the languages to analyze.\nFor a list of available languages, see [Supported languages](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported). To specify more than one language, this parameter can be repeated. If no language is specified, all the project's languages will be analyzed.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Request Analysis"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_access_token",
			"type": "string",
			"default": "",
			"description": "\n\nLGTM Enterprise users need to create and use an access token to authenticate with this API. This is optional for LGTM.com users unless they want to submit a CodeQL query for analysis of one or more projects, or to request the analysis of a patch or commit. LGTM.com users also need an access token to  check on the progress of long running tasks using the `/operations` endpoint.\nLog in to LGTM and use the **Create token** option in your Account settings page. For more detailed information, see [Authentication with the API](https://lgtm.com/help/lgtm/api/authentication-api) and [Managing access tokens](https://lgtm.com/help/lgtm/api/managing-access-tokens).\nIf you include an access token in the header of a request to the API  for data, it must have the scopes required by that endpoint. Access tokens are shown in the examples as: `Authorization: Bearer {access-token}`\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Request Analysis"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{project-id}/commits/{commit-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis For Commit"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "project-id",
			"required": true,
			"description": "The numeric project identifier.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis For Commit"
					]
				}
			}
		},
		{
			"displayName": "Commit ID",
			"name": "commit-id",
			"required": true,
			"description": "The identifier of a specific commit. Alternatively, use `latest` for the most recent analyzed commit.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis For Commit"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_access_token",
			"type": "string",
			"default": "",
			"description": "\n\nLGTM Enterprise users need to create and use an access token to authenticate with this API. This is optional for LGTM.com users unless they want to submit a CodeQL query for analysis of one or more projects, or to request the analysis of a patch or commit. LGTM.com users also need an access token to  check on the progress of long running tasks using the `/operations` endpoint.\nLog in to LGTM and use the **Create token** option in your Account settings page. For more detailed information, see [Authentication with the API](https://lgtm.com/help/lgtm/api/authentication-api) and [Managing access tokens](https://lgtm.com/help/lgtm/api/managing-access-tokens).\nIf you include an access token in the header of a request to the API  for data, it must have the scopes required by that endpoint. Access tokens are shown in the examples as: `Authorization: Bearer {access-token}`\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analyses"
					],
					"operation": [
						"Get Analysis For Commit"
					]
				}
			}
		},
];
