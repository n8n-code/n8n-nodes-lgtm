import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class LgtmApi implements ICredentialType {
        name = 'N8nDevLgtmApi';

        displayName = 'Lgtm API';

        icon: Icon = { light: 'file:../nodes/Lgtm/lgtm.svg', dark: 'file:../nodes/Lgtm/lgtm.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://lgtm.com/api/v1.0',
                        required: true,
                        placeholder: 'https://lgtm.com/api/v1.0',
                        description: 'The base URL of your Lgtm API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
