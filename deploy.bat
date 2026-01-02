@echo off
echo Creating zip file...
powershell Compress-Archive -Path index.js -DestinationPath my-nodejs-function.zip -Force

echo Uploading to S3...
aws s3 cp my-nodejs-function.zip s3://lambda-artifacts-raju/nodejs/

echo Deploying CloudFormation stack...
aws cloudformation deploy --template-file nodejs-basic-lambda.yml --parameter-overrides file://params.json --stack-name nodejs-basic-lambda --capabilities CAPABILITY_IAM

echo Deployment complete!