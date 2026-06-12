import type { INodeProperties } from 'n8n-workflow';

export const snapshotsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					]
				}
			},
			"options": [
				{
					"name": "Abort Upload",
					"value": "Abort Upload",
					"action": "Abort database upload process",
					"description": "Aborts the specified upload session and deletes any uploaded parts. After the session is aborted it cannot be restarted.\nIf any part uploads are in progress when the session is aborted, their data may not be deleted. To ensure that uploaded parts are deleted correctly, you should only abort an upload session after all part uploads have completed.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/snapshots/uploads/{{$parameter[\"session-id\"]}}"
						}
					}
				},
				{
					"name": "Complete Upload",
					"value": "Complete Upload",
					"action": "Complete snapshot upload session",
					"description": "Completes the database upload by closing the upload session, upgrading the database if appropriate, and scheduling analysis of that snapshot of the codebase.\n\nYou can view the analysis progress and access the results using the `task-result-url`.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/snapshots/uploads/{{$parameter[\"session-id\"]}}"
						}
					}
				},
				{
					"name": "Upload Part",
					"value": "Upload Part",
					"action": "Upload snapshot",
					"description": "Upload a database representing a snapshot of a codebase.  The database is sent in one or more parts. Each part is sent in the request body. \nUse the [`POST /snapshots/{project-id}/{language}`](https://lgtm.com/help/lgtm/api/api-v1#opIdinitSnapshotUpload) endpoint  to start an upload session before uploading a database part. Database parts must have been generated and prepared for upload using the CodeQL CLI or the QL command-line tools. For further information on exporting externally-built databases,  see [Preparing snapshots to upload to LGTM](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM).\n\nSplit large databases into multiple parts. Upload the parts by making a separate request for each part.  Don't upload the next part until you've successfully uploaded the previous part.\n\nIf the upload fails you should retry it with the same data.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/snapshots/uploads/{{$parameter[\"session-id\"]}}"
						}
					}
				},
				{
					"name": "Get Snapshot",
					"value": "Get Snapshot",
					"action": "Download a snapshot",
					"description": "Download a CodeQL database from LGTM, representing a snapshot of the codebase, to run queries in your IDE.\n\nThis endpoint works for projects that have been successfully analyzed for the language specified in the request.  A successful request redirects you to a URL for downloading a database that represents the code snapshot, as specified in the `Location:` header in the response. Therefore, your HTTP client should be configured to follow redirects. For example, if you are using `curl`, you can add the`-L` flag to the command.\n\nThe database is downloaded as a zip file that can be imported into an IDE equipped with a  CodeQL extension. The extension must be up to date to analyze databases downloaded from LGTM. For more information on running queries locally in your IDE, see [Runnning queries in your IDE](https://lgtm.com/help/lgtm/running-queries-ide). \n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/snapshots/{{$parameter[\"project-id\"]}}/{{$parameter[\"language\"]}}"
						}
					}
				},
				{
					"name": "Init Snapshot Upload",
					"value": "Init Snapshot Upload",
					"action": "Start snapshot upload session",
					"description": "Start a session to upload an externally-built database (which represents a snapshot of a codebase) to a project on LGTM. \n\nThis endpoint works for projects that are already on LGTM, and the selected language of  the database must already be configured. The project must be configured with 'upload' analysis mode. You can upload a \"bundled\" CodeQL database or a database exported by  the QL command-line tools (`odasa`).\n\nIf your database was generated using a version of the  command line that is older than LGTM,  LGTM will try to upgrade and analyze it when the upload is complete. You can include cached predicates in the upload, but they are ignored as the cache is  repopulated after the database has been upgraded and analyzed. However, if you want to include results with your database, make sure the database is  compatible before you start the upload session.  Incompatible databases with results won't be upgraded and therefore cannot be uploaded.  For further information on externally-built databases,  see [Preparing snapshots to upload to LGTM using the QL command-line tools](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM).\n\n    \nWhen the upload session has been successfully started, upload the database to the  upload URL returned in the response. The database can be uploaded to the upload URL in parts using  the [`PUT /snapshots/uploads/{session-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIduploadPart) endpoint. After uploading all the parts you must call  the [`POST /snapshots/uploads/{session-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIdcompleteUpload) endpoint to complete the upload session.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/snapshots/{{$parameter[\"project-id\"]}}/{{$parameter[\"language\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /snapshots/uploads/{session-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Abort Upload"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "session-id",
			"required": true,
			"description": "The id of the upload session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Abort Upload"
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
						"Snapshots"
					],
					"operation": [
						"Abort Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /snapshots/uploads/{session-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Complete Upload"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "session-id",
			"required": true,
			"description": "The id of the upload session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Complete Upload"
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
						"Snapshots"
					],
					"operation": [
						"Complete Upload"
					]
				}
			}
		},
		{
			"displayName": "PUT /snapshots/uploads/{session-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Upload Part"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "session-id",
			"required": true,
			"description": "The id of the upload session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Upload Part"
					]
				}
			}
		},
		{
			"displayName": "PUT /snapshots/uploads/{session-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Upload Part"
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
						"Snapshots"
					],
					"operation": [
						"Upload Part"
					]
				}
			}
		},
		{
			"displayName": "GET /snapshots/{project-id}/{language}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Get Snapshot"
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
						"Snapshots"
					],
					"operation": [
						"Get Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"required": true,
			"description": "The language of the database to download.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Get Snapshot"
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
						"Snapshots"
					],
					"operation": [
						"Get Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /snapshots/{project-id}/{language}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Init Snapshot Upload"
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
						"Snapshots"
					],
					"operation": [
						"Init Snapshot Upload"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"required": true,
			"description": "The language of the database to upload.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Init Snapshot Upload"
					]
				}
			}
		},
		{
			"displayName": "Commit",
			"name": "commit",
			"required": true,
			"description": "The identifier of the analyzed commit.",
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
						"Snapshots"
					],
					"operation": [
						"Init Snapshot Upload"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "The date and time of the analyzed commit (default the current time).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Snapshots"
					],
					"operation": [
						"Init Snapshot Upload"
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
						"Snapshots"
					],
					"operation": [
						"Init Snapshot Upload"
					]
				}
			}
		},
];
