function greetingWithWeather(name, weather) {
  if (weather === "sunny") {
    return `Chào ${name}! Hôm nay trời nắng tuyết vời!`;
  } else if (weather === "rainy") {
    return `Chào ${name}! Hôm nay trời mưa, hãy mang theo ô!`;
  } else {
    return `Chào ${name}! Hôm nay thời tiết khá đẹp.`;
  }
}