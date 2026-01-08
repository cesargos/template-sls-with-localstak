import { S3Event, } from 'aws-lambda';

export const main = async (event: S3Event) => {
  console.log('Evento recebido:');
  console.log(JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    console.log('Bucket:', record.s3.bucket.name);
    console.log('Arquivo:', record.s3.object.key);
  }
};

export const hello = async (event: ) => {
  console.log('Evento recebido:');
  console.log(JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    console.log('Bucket:', record.s3.bucket.name);
    console.log('Arquivo:', record.s3.object.key);
  }
};