const user1 = new User({ email: "teste@email.com" });
await user1.save();

const user2 = new User({ email: "teste@email.com" });
await user2.save();
