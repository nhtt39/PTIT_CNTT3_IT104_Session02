function getOrderSummary(products) {
  const totalBeforeDiscount = products.reduce((sum, product) => {
    return sum + (product.price * product.quantity);
  }, 0);

  const totalAfterDiscount = products.reduce((sum, product) => {
    const basePrice = product.price * product.quantity;
    const discount = basePrice * product.discount;
    const bulkDiscount = product.bulkDiscount ? basePrice * 0.05 : 0; 
    const extraDiscount = product.extraDiscount ? basePrice * product.extraDiscount : 0;
    return sum + (basePrice - discount - bulkDiscount - extraDiscount);
  }, 0);

  const details = products.map(product => {
    const basePrice = product.price * product.quantity;
    const discount = basePrice * product.discount;
    const bulkDiscount = product.bulkDiscount ? basePrice * 0.05 : 0;
    const extraDiscount = product.extraDiscount ? basePrice * product.extraDiscount : 0;
    const finalPrice = basePrice - discount - bulkDiscount - extraDiscount;
    const subtotal = finalPrice;

    return {
      name: product.name,
      finalPrice: finalPrice.toFixed(2),
      quantity: product.quantity,
      subtotal: subtotal.toFixed(2)
    };
  });

  console.log(`Total before discount: $${totalBeforeDiscount.toFixed(2)}`);
  console.log(`Total after discount: $${totalAfterDiscount.toFixed(2)}`);
  console.log("Product details:");
  details.forEach(detail => {
    console.log(`- Name: ${detail.name}, Final Price: $${detail.finalPrice}, Quantity: ${detail.quantity}, Subtotal: $${detail.subtotal}`);
  });
}