import type { Faq } from './products';

// Keep answers within the claims allowed by DECISIONS.md: no prices, free offers or named channels.
export const homeFaqs: Faq[] = [
	{
		question: 'What is NoddingGate?',
		answer: 'NoddingGate is software for homestay, Airbnb and vacation rental operators. It keeps bookings, guest messages, check-in and payments in one place.',
	},
	{
		question: 'Who is NoddingGate for?',
		answer: 'NoddingGate is for independent hosts and whole-unit rental teams: homestay owners, Airbnb hosts and property managers running units for several owners.',
	},
	{
		question: 'Can I run it from my phone?',
		answer: 'Yes. You can sort bookings, guest messages, check-in and payments from your phone between arrivals.',
	},
	{
		question: 'Will it connect to my listings?',
		answer: 'That depends on where your units are listed. We check your listing connections with you during the demo.',
	},
	{
		question: 'How do I get started?',
		answer: 'Book a demo with the form on the demo page, or contact us directly. Tell us how many units you run, and we will walk you through NoddingGate using your setup.',
	},
];

export const pricingFaqs: Faq[] = [
	{
		question: 'How much does NoddingGate cost?',
		answer: 'NoddingGate is priced by quote. The price depends on how many units you manage, the tools you use and who needs access, and is confirmed in writing after your walkthrough.',
	},
	{
		question: 'What does the quote cover?',
		answer: 'The written quote covers the units, modules, team access and setup discussed during your demo.',
	},
	{
		question: 'How do I get a quote?',
		answer: 'Send your details with the form on the demo page, or contact us directly. We follow a stay from enquiry to checkout with you, then send a written quote.',
	},
	{
		question: 'What should I have ready for the demo?',
		answer: 'Know how many units you manage, who needs access, which tools you would like to see and what you want to bring over from your current tools.',
	},
];
