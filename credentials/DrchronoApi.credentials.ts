import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DrchronoApi implements ICredentialType {
        name = 'N8nDevDrchronoApi';

        displayName = 'Drchrono API';

        icon: Icon = { light: 'file:../nodes/Drchrono/drchrono.png', dark: 'file:../nodes/Drchrono/drchrono.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://app.drchrono.com',
                        required: true,
                        placeholder: 'https://app.drchrono.com',
                        description: 'The base URL of your Drchrono API server',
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
