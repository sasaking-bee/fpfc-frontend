import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';
import { Construct } from 'constructs';

interface WebDistributionStackProps extends cdk.StackProps {
  certificate: acm.ICertificate;
}

export class WebDistributionStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: WebDistributionStackProps) {
    super(scope, id, props);

    // 1. 静的Webサイト用S3バケット
    const websiteBucket = new s3.Bucket(this, 'FpfanclubBucket', {
      bucketName: 'fpfanclub.com',
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL, // OACを使用するためパブリックアクセスは不要
      removalPolicy: cdk.RemovalPolicy.DESTROY, // 開発用
      autoDeleteObjects: true,
    });

    const hostedZone = route53.HostedZone.fromLookup(this, 'HostedZone', {
      domainName: 'fpfanclub.com',
    });

    // 2. CloudFront (渡された証明書を使用)
    const distribution = new cloudfront.Distribution(
      this,
      'FpfanclubDistribution',
      {
        defaultBehavior: {
          origin: origins.S3BucketOrigin.withOriginAccessControl(websiteBucket),
          viewerProtocolPolicy:
            cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        },
        domainNames: ['fpfanclub.com', 'www.fpfanclub.com'],
        certificate: props.certificate,
        defaultRootObject: 'index.html',
        errorResponses: [
          {
            httpStatus: 403,
            responseHttpStatus: 200,
            responsePagePath: '/index.html',
          },
          {
            httpStatus: 404,
            responseHttpStatus: 200,
            responsePagePath: '/index.html',
          },
        ],
      }
    );

    // 3. デプロイ設定 (Nuxtのgenerate成果物をアップロード)
    new s3deploy.BucketDeployment(this, 'DeployWebsite', {
      sources: [s3deploy.Source.asset('../.output/public')],
      destinationBucket: websiteBucket,
      distribution,
      distributionPaths: ['/*'], // デプロイ時にキャッシュ削除
    });

    new route53.ARecord(this, 'ApexRecord', {
      zone: hostedZone,
      recordName: 'fpfanclub.com',
      target: route53.RecordTarget.fromAlias(
        new targets.CloudFrontTarget(distribution)
      ),
    });

    new route53.ARecord(this, 'WwwRecord', {
      zone: hostedZone,
      recordName: 'www',
      target: route53.RecordTarget.fromAlias(
        new targets.CloudFrontTarget(distribution)
      ),
    });
  }
}
