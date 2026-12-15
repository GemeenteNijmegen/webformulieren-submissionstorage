import { GemeenteNijmegenCdkApp } from '@gemeentenijmegen/projen-project-type';

const project = new GemeenteNijmegenCdkApp({
  name: 'webformulieren-submissionstorage',
  cdkVersion: '2.1.0',
  defaultReleaseBranch: 'main',
  projenrcTs: true,
  devDeps: [
    '@aws-sdk/client-secrets-manager',
    '@types/sns-validator',
    'aws-sdk-client-mock',
    'testcontainers',
    '@testcontainers/localstack',
    '@types/jsonwebtoken',
    '@types/proj4',
  ],
  deps: [
    '@gemeentenijmegen/projen-project-type',
    '@gemeentenijmegen/dnssec-record',
    '@gemeentenijmegen/utils',
    '@gemeentenijmegen/apigateway-http',
    '@gemeentenijmegen/cross-region-parameters',
    '@types/aws-lambda',
    'sns-validator',
    'zod',
    '@aws-sdk/client-s3',
    '@aws-sdk/client-eventbridge',
    '@aws-sdk/client-dynamodb',
    '@aws-sdk/client-ssm',
    '@aws-sdk/s3-request-presigner',
    '@aws-lambda-powertools/logger',
    'axios',
    'dotenv',
    'jose', // 🌮
    'jsonwebtoken',
    'xlsx@0.18.5',
    'proj4',
  ],
  jestOptions: {
    jestConfig: {
      setupFiles: ['dotenv/config'],
      roots: ['test', 'src'],
    },
  },
  gitignore: [
    'src/app/submission/test/docker/',
    '**/output/',
    '**/sensitive-files/',
  ],
  depsUpgradeOptions: {
    workflowOptions: {
      branches: ['development'],
      labels: ['auto-merge'],
    },
  },
  tsconfig: {
    compilerOptions: {
      isolatedModules: true,
    },
  },
});
project.synth();