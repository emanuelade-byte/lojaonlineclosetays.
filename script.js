document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('orderForm');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const product = form.product.value;
      const quantity = form.quantity.value;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();

      if (!product || !quantity || !name || !email || !phone) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
      }

      const subject = encodeURIComponent(`Pedido de produto - ${product}`);
      const body = encodeURIComponent(
        `Olá,%0D%0A%0D%0ADesejo fazer um pedido com os detalhes abaixo:%0D%0A%0D%0A` +
          `Produto: ${product}%0D%0A` +
          `Quantidade: ${quantity}%0D%0A` +
          `Nome: ${name}%0D%0A` +
          `Email: ${email}%0D%0A` +
          `Telefone: ${phone}%0D%0A` +
          `Mensagem: ${message}%0D%0A%0D%0A` +
          `Aguardo retorno para finalizar o pedido.%0D%0A`
      );

      window.location.href = `mailto:contato@closetaysa.com.br?subject=${subject}&body=${body}`;
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const selectedProduct = urlParams.get('produto');

  if (selectedProduct) {
    const productField = document.getElementById('product');
    if (productField) {
      const optionExists = Array.from(productField.options).some(
        option => option.value.toLowerCase() === selectedProduct.toLowerCase()
      );
      if (optionExists) {
        productField.value = selectedProduct;
      }
    }
  }
});
