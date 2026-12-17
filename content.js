/* Everything Jaimini is likely to change lives here.
   To swap a photo: put it in /img and change the file name below. */
window.CONTENT = {
  cakes: [
    { img: "cheesecake-three-quarter.jpg", name: "Mango and passion fruit cheesecake",
      text: "Vanilla bean cheesecake on a stem ginger base, piled with meringue and fresh mango.",
      alt: "Cheesecake piled with broken meringue, mango and passion fruit on a dark glazed plate" },
    { img: "brownies.jpg", name: "Salted caramel brownies",
      text: "Dark, gooey and swirled with caramel.",
      alt: "Dark chocolate brownies with salted caramel swirled through the top" },
    { img: "profiteroles.jpg", name: "Ginger profiteroles",
      text: "White chocolate and crystallised stem ginger.",
      alt: "Profiteroles drizzled with white chocolate and topped with crystallised ginger" },
    { img: "chocolate-30th.jpg", name: "Chocolate and butterscotch",
      text: "A celebration cake, made for a thirtieth.",
      alt: "Gold and black birthday cake with gold spheres and a number thirty on top" },
    { img: "brunch-board.jpg", name: "Brunch boards",
      text: "Pastries, waffles, fruit and things to dip.",
      alt: "Long brunch board with croissants, waffles, pancakes, berries, grapes and orange slices" }
  ],
  ingredients: [
    ["Chocolate", "from Ecuador"],
    ["Vanilla", "from Madagascar"],
    ["Passion fruit", "from Madeira"],
    ["Salted butter", "from Cornwall"],
    ["Fruit curd", "from just down the road"]
  ],
  steps: [
    ["Tell me the date", "Two to three weeks\u2019 notice is comfortable. Weddings and big parties need longer."],
    ["We settle the cake", "Flavour, size and how it should look. I\u2019ll give you a price before you commit."],
    ["Come and collect it", "Collection is from Cambridgeshire. Local delivery can be arranged."]
  ],
  form: { live: false, endpoint: "https://api.web3forms.com/submit", key: "" }
};
