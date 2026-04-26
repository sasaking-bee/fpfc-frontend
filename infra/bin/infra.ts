#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { WebDistributionStack } from '../lib/web-distribution-stack';
import { CertificateStack } from '../lib/certificate-stack';

const app = new cdk.App();
const PREFIX = 'FpfcFrontend';

const certStack = new CertificateStack(app, `${PREFIX}-CertificateStack`, {
  env: { region: 'us-east-1', account: '906996321992' },
  crossRegionReferences: true,
});

new WebDistributionStack(app, `${PREFIX}-WebDistributionStack`, {
  certificate: certStack.certificate,
  env: {
    account: '906996321992',
    region: 'ap-northeast-1',
  },
  crossRegionReferences: true,
});
