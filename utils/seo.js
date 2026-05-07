export const getPageSEO = (page) => {
  const seoConfigs = {
    home: {
      title: 'Twaryapi - Jokes, Rizz Lines & Image Fun Generator',
      description: 'Your ultimate fun destination! Get hilarious jokes, smooth rizz lines, random memes, and fun image generators.',
      path: '/',
    },
    jokes: {
      title: 'Random Jokes Generator - Hilarious & Clean Jokes | Twaryapi',
      description: 'Get unlimited random jokes! From dad jokes to clean humor. Our joke generator API delivers fresh, funny content instantly. Perfect for entertainment!',
      path: '/tester',
      keywords: 'random jokes, joke generator, funny jokes, dad jokes, clean jokes, hilarious jokes'
    },
    rizz: {
      title: 'Rizz Lines Generator - Smooth Pickup Lines & Flirty Quotes | Twaryapi',
      description: 'Master the art of rizz! Get smooth pickup lines, flirty quotes, and charming conversation starters. Our rizz generator is updated daily!',
      path: '/tester',
      keywords: 'rizz lines, pickup lines, flirty quotes, smooth talk, rizz generator, dating tips'
    },
    imagefun: {
      title: 'Image Fun Generator - Memes, Funny Pictures & Filters | Twaryapi',
      description: 'Create hilarious images, generate memes, and apply fun filters! Our image fun API lets you create and share funny content instantly.',
      path: '/tester',
      keywords: 'meme generator, funny images, image filters, photo fun, meme maker, funny pictures'
    }
  };

  return seoConfigs[page] || seoConfigs.home;
};