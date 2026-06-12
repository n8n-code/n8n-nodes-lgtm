import type { INodeProperties } from 'n8n-workflow';

export const codeReviewsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					]
				}
			},
			"options": [
				{
					"name": "Request Review",
					"value": "Request Review",
					"action": "Run code review for a patch",
					"description": "Trigger the code review of a patch. This is available for projects with Git repositories.\n\nYour request must include:\n\n  * Identifier for the base commit\n  * Patch generated using `git diff --binary` (see [git diff](https://git-scm.com/docs/git-diff))\n  * Header `Content-Type: application/octet-stream`\n  * For both LGTM.com and LGTM Enterprise, an access token with the `codereviews:write` scope\n\nNote that if you make a request using Curl, you'll also need to add `--data-binary` to the request to ensure that the patch you supply in the body is sent with newlines unchanged.\nYou can track the progress of the review using the task result URL returned on creation of the task, or by calling the `/operations` endpoint with the operations identifier returned by the request. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation). Alternatively, if you supply a callback URL you'll get a post-back automatically on completion of the review.\n\nWhen the review is complete, you can access the results using the task result URL.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/codereviews/{{$parameter[\"project-id\"]}}"
						}
					}
				},
				{
					"name": "Get Code Review",
					"value": "Get Code Review",
					"action": "Get results of code review",
					"description": "Get the results of a code review using the review identifier for the task.\n\nWhen you request a code review, the response includes a task result URL of the form: `/codereviews/{review-id}`.\n\nThis endpoint reports the results of a complete code review, or the status of a review  that's still in progress.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/codereviews/{{$parameter[\"review-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /codereviews/{project-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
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
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "Base",
			"name": "base",
			"required": true,
			"description": "The identifier for the base commit.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "base",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external-id",
			"required": true,
			"description": "Your reference number for the code review.",
			"default": "integer",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "external-id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "Review URL",
			"name": "review-url",
			"description": "An informative back-link to an external system.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "review-url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "Callback URL",
			"name": "callback-url",
			"description": "The callback URL for LGTM to post to on completion of the review.\nWhen the code review is complete, the API sends an HTTP POST request to the callback URL with the result of the code review in the request body. The code review results in the request body are identical to the results accessed through the [`/codereviews/{review-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIdgetCodeReview) end-point.\nIf you specify a `callback-secret`, the request also includes an `x-lgtm-signature` header with a digital signature of the request's contents.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "callback-url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "Callback Secret",
			"name": "callback-secret",
			"description": "The `callback-secret` is used to compute a signature which is included in the `x-lgtm-signature` header of the callback response.\nThe receiver of the callback can check the validity of the response by computing the signature using HMAC-SHA1 and verifying that it matches the `x-lgtm-signature` header value.\nThe HMAC algorithm requires byte sequences as inputs for both the secret and the message. The callback secret string must be converted to bytes using UTF-8 encoding. The response body should ideally be read as a plain byte sequence. Conversion to, for example a JSON object, and back to a byte sequence might change the formatting, and would invalidate the signature.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "callback-secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "POST /codereviews/{project-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Request Review"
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
						"Code Reviews"
					],
					"operation": [
						"Request Review"
					]
				}
			}
		},
		{
			"displayName": "GET /codereviews/{review-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Get Code Review"
					]
				}
			}
		},
		{
			"displayName": "Review ID",
			"name": "review-id",
			"required": true,
			"description": "The identifier for the review (from the `task-result-url`).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Code Reviews"
					],
					"operation": [
						"Get Code Review"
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
						"Code Reviews"
					],
					"operation": [
						"Get Code Review"
					]
				}
			}
		},
];
