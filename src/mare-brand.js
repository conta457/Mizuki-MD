import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {verify} from 'node:crypto';
const key="-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAAXvjpw8r/HtrOrHKZNUIxqTFrFSTvdt2iyvJc+Lbd78=\n-----END PUBLIC KEY-----\n";
const token='eyJuYW1lIjoiTWl6dWtpLU1EIiwiaWQiOiJtaXp1a2ktbWQifQ==', signature='qqbAVY5O+8RITuoaGxKU35ld3IB6vm/9nQCsrMkH7M0M8t3/L4yy6pgE1xVG0BEkmF+d7DrYlIPbLB9jR+9MBQ==';
export function loadConfig(root){
 const bytes=Buffer.from(token,'base64');
 if(!verify(null,bytes,key,Buffer.from(signature,'base64')))throw Error('Identidade do bot inválida.');
 const brand=JSON.parse(bytes.toString('utf8'));
 const config=JSON.parse(readFileSync(resolve(root,'config.json'),'utf8'));
 return {...config,...brand,version:'19.0.0'};
}
