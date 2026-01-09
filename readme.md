subir docker
docker compose up -d

deploy no locakstack
npx serverless deploy --stage local

teste local
aws --endpoint-url=http://localhost:4566 s3 ls 
aws --endpoint-url=http://localhost:4566 s3 ls s3://uploads
aws --endpoint-url=http://localhost:4566 s3 cp test.txt s3://uploads/test.txt

Invocar manualmente (teste direto)
aws --endpoint-url=http://localhost:4566 lambda invoke \
  --function-name processFile \
  out.json

Confirme o nome das lambdas criadas:
aws --endpoint-url=http://localhost:4566 lambda list-functions

Ver logs da lambda dentro do localstack
docker logs 449859361be6 => para ver o log da lambda => pegar id com docker ps

aws --endpoint-url=http://localhost:4566 logs tail /aws/lambda/template-sls-with-localstack-local-processFile --follow


1. Listar log groups
    aws --endpoint-url=http://localhost:4566 logs describe-log-groups
2. pegar o logGroupName retornado da lambda no qual vc quer ver o log do cloudwatch

2.1 Comando rapido e simples para ver os logs em dev 
    aws --endpoint-url=http://localhost:4566 logs tail /aws/lambda/template-sls-with-localstack-local-processFile --follow

    ONDE: O /aws/lambda/NOME... é o logGroupName retornado do comando anterior


3. usar o comando para listar as streams e pegar o nome da stream do log em logStreamName
    aws --endpoint-url=http://localhost:4566 logs describe-log-streams \
      --log-group-name /aws/lambda/template-sls-with-localstack-local-processFile
4. usar o comando para ver os logs 
    aws --endpoint-url=http://localhost:4566 logs get-log-events \
      --log-group-name /aws/lambda/processFile \
      --log-stream-name "2026/01/09/[\$LATEST]c50e466d0d0c3d00cc9954a2b7b8afc7"