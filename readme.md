subir docker
docker compose up -d

deploy no locakstack
npx serverless deploy --stage local

teste local
aws --endpoint-url=http://localhost:4566 s3 cp test.txt s3://uploads/test.txt