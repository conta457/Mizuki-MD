import {randomInt} from 'node:crypto';
export function addExclusive({add,commands,config}){
 const p=config.prefix;
 if(commands.has('protocoloreuniao'))throw Error('Comando repetido: protocoloreuniao');
 add('protocoloreuniao','adm',"Modelo de pauta para reunião de administradores",c=>{return c.reply('Pauta da administração\n1. Pendências do grupo\n2. Regras e avisos\n3. Sugestões recebidas\n4. Responsáveis e próximos passos');}, {group:true,admin:true});
 if(commands.has('resumoprotecao'))throw Error('Comando repetido: resumoprotecao');
 add('resumoprotecao','security',"Resumo das proteções principais",c=>{const g=c.store.group(c.chat);return c.reply(`Proteções do grupo\nLinks: ${g.antilink?'ativo':'desligado'}\nFlood: ${g.antiflood?'ativo':'desligado'}\nRepetição: ${g.antiRepeat?'ativo':'desligado'}`);}, {group:true});
 if(commands.has('roteiroevento'))throw Error('Comando repetido: roteiroevento');
 add('roteiroevento','community',"Modelo de organização de evento",c=>{return c.reply('Evento do grupo\n• Definir tema e horário\n• Divulgar regras\n• Confirmar responsáveis\n• Registrar o resultado');});
}
