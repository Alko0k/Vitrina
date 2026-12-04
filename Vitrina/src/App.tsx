import { Encabezado } from "./components/Encabezado/Encabezado";
import { calcularDescuento, formatearPrecio, MINIMO_ENVIO_GRATIS, faltaParaEnvioGratis } from "./utils/precios";

function App() {

  let precioOriginal: number = 10000;
  let precioConDescuento: number = 8000;
  let valorCompra: number = 100000;

  return (
    <main>
      <Encabezado />
      <h1>Vitrina Tienda en Línea</h1>
      <p>Bienvenido a nuestra tienda en línea, donde encontrarás una amplia variedad de productos de alta calidad. Explora nuestras categorías y descubre ofertas exclusivas.</p>
      <p>{formatearPrecio(180000)}</p>
      <p>Para un producto que costaba inicialmente: {formatearPrecio(precioOriginal)} y con el descuento ahora vale:
      {formatearPrecio(precioConDescuento)}, el descuento aplicado es de: 
      {formatearPrecio(calcularDescuento(precioOriginal, precioConDescuento))}%</p>
      <p>El mínimo para envío gratis es de: {formatearPrecio(MINIMO_ENVIO_GRATIS)}</p>
      <p>Para una compra de {formatearPrecio(valorCompra)} me falta {formatearPrecio(faltaParaEnvioGratis
        (valorCompra))} para el envío gratis.</p>
    </main>
  )
}

export default App
