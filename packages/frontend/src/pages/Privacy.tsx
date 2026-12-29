import React from 'react';
import { COMPANY } from '../company';
import LegalPage, { Grievances, List, Mail, Section } from '../components/LegalPage';

// Keep this in step with what the backend really stores and shares: see
// packages/backend/src/migrations and packages/backend/src/services.
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro={`This policy explains what personal data ${COMPANY.name} (CIN ${COMPANY.cin}) collects when you use Test Analytics, why, and the choices you have.`}
    >
      <Section title="What we collect">
        <List>
          <li>
            <b>Account:</b> your email address, name if you give it, and password (stored only as a one-way hash). If you
            sign in with Google, we receive your name, email address, profile picture and Google account ID.
          </li>
          <li>
            <b>Test data you send:</b> test names, results, timings and error messages, browser and operating system,
            environment, build ID, branch, commit, and the commit author's name or username. For some tests this includes
            Playwright traces and screenshots, which contain whatever your tests show on screen.
          </li>
          <li>
            <b>Keys and connections:</b> your Test Analytics API key (stored as a hash), your Slack webhook address if you
            add one, and your own Anthropic or OpenAI key if you add one (stored encrypted).
          </li>
          <li>
            <b>Payments:</b> your plan, subscription status, renewal date and Razorpay subscription ID. Your card, UPI and
            bank details go directly to Razorpay and never reach us.
          </li>
          <li>
            <b>Messages:</b> your email address, message and any attachment when you use the contact form.
          </li>
        </List>
      </Section>
      <Section title="How we use it">
        <p>
          To run Test Analytics for you, to process payments and apply your plan, to send account emails and the alerts
          you set up, to keep the service secure and within its limits, and to answer your messages. We do not sell your
          data and do not use it for advertising.
        </p>
      </Section>
      <Section title="Who we share it with">
        <p>Only with the providers that run parts of Test Analytics for us, or that you choose to connect:</p>
        <List>
          <li>
            <b>Anthropic or OpenAI:</b> when you ask for an AI investigation, the test's name, history and recent error
            messages are sent to Anthropic, or to the provider whose key you added. Traces and screenshots are not sent.
          </li>
          <li>
            <b>Slack and QuickChart:</b> if you add a Slack webhook, test summaries are sent to Slack, and the figures for
            the chart in those messages are sent to QuickChart, which draws it.
          </li>
          <li>
            <b>Razorpay:</b> processes payments, and receives your email address and account ID when you subscribe.
          </li>
          <li>
            <b>Google:</b> provides sign-in with Google. Its sign-in script loads with the site, so Google receives your
            IP address.
          </li>
          <li>
            <b>Hosting and email providers:</b> Railway runs our servers, GitHub Pages serves the website, and an email
            delivery provider sends our emails.
          </li>
        </List>
        <p>
          Some of these providers store or process data outside India, including in the United States. We may also disclose
          data if the law requires it.
        </p>
      </Section>
      <Section title="Traces and screenshots">
        <p>
          Your dashboards, traces and screenshots need your login. When you open a file, we create a link to it that works
          for one hour, so that Playwright's viewer (trace.playwright.dev) can load your traces in your browser. Anyone who
          has that link can open the file until it expires, so do not share it outside your team. Keep secrets and real
          customer data out of your tests.
        </p>
      </Section>
      <Section title="Cookies and browser storage">
        <p>
          We use your browser's storage to keep you signed in and to remember your light or dark theme. Google may set its
          own cookies when you sign in with Google. We do not use advertising or analytics trackers.
        </p>
      </Section>
      <Section title="How long we keep it">
        <p>
          Deleting a project deletes its test results, traces and screenshots. Otherwise we keep your data while your
          account exists, but may delete results older than the test history included in your plan. If you ask us to delete
          your account, we delete your data within 30 days, except payment records, which we keep for as long as tax and
          accounting law requires.
        </p>
      </Section>
      <Section title="Your choices and rights">
        <List>
          <li>Delete your projects, or remove your AI key, in the app at any time.</li>
          <li>
            Ask for a copy of your data, its correction or deletion, or withdraw your consent, by emailing <Mail /> from
            your account's email address.
          </li>
          <li>
            If your details appear in results sent by a team you work with, such as your name as a commit author, please
            ask that team first. We will help them act on your request.
          </li>
        </List>
      </Section>
      <Section title="Security">
        <p>
          Connections are encrypted (HTTPS), passwords and API keys are hashed, AI keys are encrypted and access to the
          database is restricted. No system is perfectly secure; if we learn of a breach that affects you, we will tell
          you.
        </p>
      </Section>
      <Section title="Children">
        <p>Test Analytics is for software teams and is not meant for anyone under 18.</p>
      </Section>
      <Section title="Changes to this policy">
        <p>
          If we change this policy, we will update the date at the top and, for significant changes, tell you in the app or
          by email.
        </p>
      </Section>
      <Section title="Questions and grievances">
        <Grievances />
      </Section>
    </LegalPage>
  );
}
