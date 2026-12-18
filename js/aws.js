window.SGAIRAws = {
  mode: 'documental',
  note: 'Inventario documental de AWS Lista 08. No consulta la API en tiempo real ni utiliza credenciales en el navegador.',
  resources: [
    {type:'VPC',name:'VPC-08',detail:'10.8.0.0/16'},
    {type:'Subred pública',name:'SUBNET-PUBLICA-08',detail:'10.8.1.0/24 · us-east-1a'},
    {type:'Subred privada',name:'SUBNET-PRIVADA-08',detail:'10.8.2.0/24 · us-east-1a'},
    {type:'EC2',name:'WEB-08',detail:'10.8.1.126 · Elastic IP 100.30.49.233'},
    {type:'EC2',name:'BD-08',detail:'10.8.2.87 · MySQL 3306 · sin IPv4 pública'}
  ]
};