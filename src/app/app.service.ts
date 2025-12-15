import { Injectable } from '@angular/core';
import _ from 'lodash';
import axios from 'axios';

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

@Injectable({
  providedIn: 'root',
})
export class AppService {
  quotes: Array<Quote> = [
    {
      id: 1,
      quote:
        "Life isn't about getting and having, it's about giving and being.",
      author: 'Kevin Kruse',
    },
    {
      id: 2,
      quote:
        "Your time is limited, so don't waste it living someone else's life.",
      author: 'Steve Jobs',
    },
    {
      id: 3,
      quote: 'The only way to do great work is to love what you do.',
      author: 'Steve Jobs',
    },
    {
      id: 4,
      quote:
        'Success is not the key to happiness. Happiness is the key to success.',
      author: 'Albert Schweitzer',
    },
    {
      id: 5,
      quote: 'Do what you can, with what you have, where you are.',
      author: 'Theodore Roosevelt',
    },
    {
      id: 6,
      quote: "Believe you can and you're halfway there.",
      author: 'Theodore Roosevelt',
    },
    {
      id: 7,
      quote: 'It does not matter how slowly you go as long as you do not stop.',
      author: 'Confucius',
    },
    {
      id: 8,
      quote: 'Act as if what you do makes a difference. It does.',
      author: 'William James',
    },
    {
      id: 9,
      quote:
        'Happiness is not something ready made. It comes from your own actions.',
      author: 'Dalai Lama',
    },
    {
      id: 10,
      quote: 'Dream big and dare to fail.',
      author: 'Norman Vaughan',
    },
  ];

  getQuotes(): Array<Quote> {
    return this.quotes;
  }

  async getRandomQuote(): Promise<Quote> {
    const { data } = await axios.get(`https://dummyjson.com/quotes/random`);
    return data;
  }
}
