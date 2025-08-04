let phoneBooks = [];

function addContact(name, phoneNumber, email) {
  const contact = {
    name: name,
    phoneNumber: phoneNumber,
    email: email
  };
  phoneBooks.push(contact);
}

function displayContact() {
  if (phoneBooks.length === 0) {
    console.log("Danh bạ trống!");
    return;
  }
  console.log("Danh bạ điện thoại:");
  phoneBooks.forEach((contact, index) => {
    console.log(`${index + 1}. Tên: ${contact.name}, Số điện thoại: ${contact.phoneNumber}, Email: ${contact.email}`);
  });
}