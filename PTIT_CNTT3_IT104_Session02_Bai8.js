function displayUserInfo(user) {
  const age = user.age || "unknown";
  const city = user.location?.city || "unknown";
  const country = user.location?.country || "unknown";
  const jobTitle = user.job?.title || "unknown";
  const company = user.job?.company || "unknown";
  const email = user.contact?.email || "unknown";
  const phone = user.contact?.phone || "unknown";

  let output = `${user.name} is ${age} years old, lives in ${city}, ${country}`;
  if (jobTitle !== "unknown" || company !== "unknown") {
    output += `, works as ${jobTitle} at ${company}`;
  }
  if (email !== "unknown" || phone !== "unknown") {
    output += `, and can be contacted via ${email}`;
    if (phone !== "unknown") {
      output += ` or ${phone}`;
    }
  }
  output += ".";

  console.log(output);
}