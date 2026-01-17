class Usuarios {
  constructor() {
    this.url = 'https://jsonplaceholder.typicode.com/users';
    this.data = null;
    this.cargarData();
  }
  
  cargarData() {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', this.url, true);

      xhr.onload = () => {
        if (xhr.status === 200) {
          this.data = JSON.parse(xhr.responseText);
          console.log('Datos cargados');
          console.log(this.data);
          resolve(this.data);
        } else {
          reject(new Error(`Error: ${xhr.status}: ${xhr.statusText}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error('Error de red o CORS'));
      };

      xhr.send();
    });
  }

  listarNombres() {
    if (!this.data) {
      console.log('Los datos aún no se han cargado');
      return [];
    }

    const nombres = this.data.map(usuario => usuario.name);
    console.log(`Nombres de usuarios: `);
    nombres.forEach((nombre, index) => {
      console.log(`${index + 1}. ${nombre}`);
    });
    return nombres;
  }

  buscarUsuarioBasico() {
    if (!this.data) {
      console.log('Los datos aún no se han cargado');
      return;
    }

    const nombreBuscado = prompt('Ingrese el nombre del usuario: ');
    if (!nombreBuscado) return;

    const usuario = this.data.find(user =>
      user.name.toLowerCase().includes(nombreBuscado.toLowerCase())
    );

    if (usuario) {
      console.log('Información básica');
      console.log(`Nombre: ${usuario.name}`);
      console.log(`UserName: ${usuario.username}`);
      console.log(`Email: ${usuario.email}`);
    } else {
      console.log('Usuario no encontrado');
    }
  }

  buscarUsuarioDireccion() {
    if (!this.data) {
      console.log('Los datos aún no se han cargado');
      return;
    }

    const nombreBuscado = prompt('Ingresa el nombre del usuario: ');
    if (!nombreBuscado) return;

    const usuario = this.data.find(user =>
      user.name.toLowerCase().includes(nombreBuscado.toLowerCase())
    );

    if (usuario && usuario.address) {
      console.log('Dirección completa: ');
      console.log(`Calle: ${usuario.address.street}`);
      console.log(`Suite: ${usuario.address.suite}`);
      console.log(`Ciudad: ${usuario.address.city}`);
      console.log(`Código postal: ${usuario.address.zipcode}`);
      console.log(`Geo: Lat ${usuario.address.geo.lat}, lng ${usuario.address.geo.lng}`);
    } else if (usuario) {
      console.log('El usuario no tiene dirección registrada');
    } else {
      console.log('Usuario no encontrado');
    }
  }

  buscarUsuarioAvanzado() {
    if (!this.data) {
      console.log('Los datos aún no se han cargado');
      return;
    }

    const nombreBuscado = prompt('Ingrese el nombre del usuario');
    if (!nombreBuscado) return;

    const usuario = this.data.find(user =>
      user.name.toLowerCase().includes(nombreBuscado.toLowerCase())
    );

    if (usuario) {
      console.log('Información avanzada');
      console.log(`Teléfono: ${usuario.phone}`);
      console.log(`Sitio web: ${usuario.website}`);

      if (usuario.company) {
        console.log('Compañía');
        console.log(`Nombre: ${usuario.company.name}`);
        console.log(`Frase: ${usuario.company.catchPhrase}`);
        console.log(`BS: ${usuario.company.bs}`);
      }
    } else {
      console.log('Usuario no encontrado');
    }
  }

  listarCompanias() {
    if (!this.data) {
      console.log('Los datos aún no se han cargado');
      return [];
    }

    const companias = this.data
      .filter(usuario => usuario.company)
      .map(usuario => ({
        nombre: usuario.company.name,
        frase: usuario.company.catchPhrase
      }));

    console.log('Compañías y sus frases');
    companias.forEach((compania, index) => {
      console.log(`${index + 1}. ${compania.nombre}: "${compania.frase}"`);
    });
    return companias;
  }

  listarNombresOrdenados() {
    if (!this.data) {
      console.log('Los datos aún no se han cargado');
      return [];
    }

    const nombresOrdenados = this.data
      .map(usuario => usuario.name)
      .sort((a, b) => a.localeCompare(b));

    console.log('Nombres ordenados alfabéticamente');
    nombresOrdenados.forEach((nombre, index) => {
      console.log(`${index + 1}. ${nombre}`);
    });
    return nombresOrdenados;
  }
}

function crearInterfaz(usuariosIntance) {
  const app = document.getElementById('app') || document.body;

  const botones = [
    { texto: '1. Listar Nombres', metodo: 'listarNombres' },
    { texto: '2. Buscar Usuario Básico', metodo: 'buscarUsuarioBasico' },
    { texto: '3. Buscar Dirección', metodo: 'buscarUsuarioDireccion' },
    { texto: '4. Buscar Info Avanzada', metodo: 'buscarUsuarioAvanzado' },
    { texto: '5. Listar Compañías', metodo: 'listarCompanias' },
    { texto: '6. Nombres Ordenados', metodo: 'listarNombresOrdenados' }
  ];

  botones.forEach((boton) => {
    const btn = document.createElement('button');
    btn.textContent = boton.texto;
    
    // estilos básicos
    btn.style.cssText = `
      display: block;
      margin: 10px;
      padding: 10px 20px;
      background: #4CAF50;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 14px;
    `;

    btn.onclick = () => {
      if(usuariosIntance){
        usuariosIntance[boton.metodo]();
      } else {
        console.error('La instancia no está disponible');
      }
    };

    app.appendChild(btn);
  });

}

document.addEventListener('DOMContentLoaded', async () => {
  console.log('Iniciando la aplicación ....');

  try {
    const usuariosIntance = new Usuarios();

    setTimeout(() => {
      if(usuariosIntance.data){
        console.log('Aplicación lista');
        crearInterfaz(usuariosIntance);
      } else {
        console.error('No se pudieron cargar los datos');
      }
    }, 1000);
  } catch(err){
    console.error('Error al inicializar', err);
  }
});
