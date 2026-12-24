import React from 'react';
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Theme, MediaTheme} from '@astryxdesign/core/theme';
import {stoneTheme} from '@astryxdesign/theme-stone/built';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {Token} from '@astryxdesign/core/Token';
import {Link} from '@astryxdesign/core/Link';
import {Blockquote} from '@astryxdesign/core/Blockquote';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {ArrowRight, ArrowLeft, Compass, ShieldCheck, ChartNoAxesCombined, Mail, Phone, MapPin, Menu, ExternalLink} from 'lucide-react';
import {SERVICES, POSTS, QUOTES} from './content.js';

const ICONS = {Compass, ShieldCheck, ChartNoAxesCombined};
const EMAIL = 'mailto:mail@davidfrancoadvisory.com';
const LINKEDIN = 'https://www.linkedin.com/in/francodavid/';
const NAV = [['index.html', 'Home'], ['02-services.html', 'Services'], ['about.html', 'About'], ['blog.html', 'Insights'], ['05-contact.html', 'Contact']];
const noop = () => {};

const Eyebrow = ({children}) => <Text type="supporting" color="secondary" weight="semibold" className="eyebrow">{children}</Text>;
const Wrap = ({children, className = '', ...rest}) => <div className={`wrap ${className}`} {...rest}>{children}</div>;
const Stat = ({value, label}) => (
  <VStack gap={0}>
    <Text type="large" weight="bold" className="stat">{value}</Text>
    <Text type="supporting" color="secondary">{label}</Text>
  </VStack>
);

const SectionHead = ({eyebrow, title, action}) => (
  <div className="section-head">
    <VStack gap={2}><Eyebrow>{eyebrow}</Eyebrow><Heading level={2} className="h2">{title}</Heading></VStack>
    {action}
  </div>
);

const PostCard = ({post, base = '', level = 3}) => (
  <div className="post-card" data-category={post.category.toLowerCase()}>
    <Card padding={0} height="100%">
      <AspectRatio ratio={16 / 9}><img className="cover" src={`${base}assets/img/${post.image}`} alt="" loading="lazy" /></AspectRatio>
      <div className="pad">
        <VStack gap={3}>
          <HStack gap={3} vAlign="center"><Token size="sm" label={post.category} /><Text type="supporting" color="secondary">{post.date} · 4 min read</Text></HStack>
          <Heading level={level} className="h3"><a className="cover-link" href={`${base}post/${post.slug}.html`}>{post.title}</a></Heading>
          <Text type="body" color="secondary">{post.summary}</Text>
        </VStack>
      </div>
    </Card>
  </div>
);

const Quote = ({q, text = q.text}) => (
  <Blockquote cite={<>
    <Text type="body" weight="bold" display="block">{q.name}</Text>
    {q.role.map((r) => <Text key={r} type="supporting" color="secondary" display="block">{r}</Text>)}
    {q.link && <Link href={q.link} target="_blank" rel="noopener">LinkedIn Profile</Link>}
  </>}>
    {text.map((p) => <p key={p}>{p}</p>)}
  </Blockquote>
);

const ContactBand = ({base = ''}) => (
  <Wrap><MediaTheme mode="dark"><section className="band">
    <VStack gap={2}>
      <Heading level={2} className="h2">Navigating complexity.</Heading>
      <Text type="body" color="secondary">Strategy &amp; Risk advice to Boards and Senior Executives.</Text>
    </VStack>
    <Button label="Contact" variant="primary" size="lg" className="band-button" href={`${base}05-contact.html`} endContent={<ArrowRight size={18} aria-hidden />} />
  </section></MediaTheme></Wrap>
);

const Home = () => <>
  <Wrap className="hero">
    <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={10} align="center">
      <VStack gap={6}>
        <VStack gap={4}>
          <Eyebrow>Non-Life Specialty Insurance</Eyebrow>
          <Heading level={1} type="display-1" className="display"><em>Strategy&nbsp;&amp;&nbsp;Risk</em> advice to Boards and Senior Executives.</Heading>
          <Text type="large" color="secondary">Advising Boards and Executives on how to navigate a shifting landscape and turn complexity into opportunity.</Text>
        </VStack>
        <HStack gap={3} wrap="wrap">
          <Button label="Services" variant="primary" size="lg" href="02-services.html" endContent={<ArrowRight size={18} aria-hidden />} />
          <Button label="About David" variant="secondary" size="lg" href="about.html" />
        </HStack>
        <VStack gap={4}>
          <Divider />
          <HStack gap={8} wrap="wrap">
            <Stat value="20+ years" label="Law, risk and insurance" />
            <Stat value="3 countries" label="Spain, UK, Belgium" />
            <Stat value="6 languages" label="Spoken" />
          </HStack>
        </VStack>
      </VStack>
      <img className="portrait" src="assets/img/david-franco.jpg" width="664" height="680" alt="Portrait of David Franco" />
    </Grid>
  </Wrap>

  <Wrap className="section">
    <SectionHead eyebrow="What I do" title="Services" action={<Button label="All services" variant="ghost" href="02-services.html" endContent={<ArrowRight size={16} aria-hidden />} />} />
    <Grid columns={{minWidth: 280, max: 3, repeat: 'fit'}} gap={5}>
      {SERVICES.map((s) => { const I = ICONS[s.icon]; return (
        <Card key={s.title} padding={6} height="100%"><VStack gap={4}>
          <span className="icon"><I size={22} aria-hidden /></span>
          <VStack gap={2}><Heading level={3} className="h3">{s.title}</Heading><Text type="body" color="secondary">{s.points[0]}</Text></VStack>
        </VStack></Card>); })}
    </Grid>
  </Wrap>

  <Wrap className="section"><MediaTheme mode="dark"><div className="feature-quote">
    <Quote q={QUOTES[0]} />
    <Button label="More testimonials" variant="secondary" href="about.html#testimonials" />
  </div></MediaTheme></Wrap>

  <Wrap className="section">
    <SectionHead eyebrow="Latest thinking" title="Insights" action={<Button label="All insights" variant="ghost" href="blog.html" endContent={<ArrowRight size={16} aria-hidden />} />} />
    <Grid columns={{minWidth: 280, max: 3, repeat: 'fit'}} gap={5}>{POSTS.map((p) => <PostCard key={p.slug} post={p} />)}</Grid>
  </Wrap>
  <ContactBand />
</>;

const PageHead = ({eyebrow, title, children}) => <Wrap className="page-head"><VStack gap={4}><Eyebrow>{eyebrow}</Eyebrow><Heading level={1} type="display-2" className="display-2">{title}</Heading>{children}</VStack></Wrap>;

const Services = () => <>
  <PageHead eyebrow="What I do" title="Services" />
  <Wrap><VStack gap={5}>
    {SERVICES.map((s, i) => { const I = ICONS[s.icon]; return (
      <Card key={s.title} padding={0}><div className="service">
        <HStack gap={4} vAlign="center"><span className="icon"><I size={22} aria-hidden /></span>
          <VStack gap={0}><Text type="supporting" color="secondary">{`0${i + 1}`}</Text><Heading level={2} className="h2">{s.title}</Heading></VStack></HStack>
        <ul className="points">{s.points.map((p) => <li key={p}><Text type="large">{p}</Text></li>)}</ul>
      </div></Card>); })}
  </VStack></Wrap>
  <ContactBand />
</>;

const FACTS = [['International experience', ['Spain', 'UK', 'Belgium']], ['Qualifications', ['BA & MA in Law', 'MA in Conflict Resolution', 'MA in International Relations', 'Diploma in Insurance']], ['Languages', ['Spanish', 'English', 'French', 'Catalan', 'Italian', 'Dutch']]];
const About = () => <>
  <Wrap className="hero about">
    <div className="about-grid">
      <img className="portrait" src="assets/img/david-franco.jpg" width="664" height="680" alt="Portrait of David Franco" />
      <VStack gap={5}>
        <VStack gap={3}><Eyebrow>About</Eyebrow><Heading level={1} type="display-2" className="display-2">David Franco</Heading></VStack>
        <Text type="large">Building on an international career spanning over 20 years across law, risk and specialty insurance, I am driven by a passion to understand and uncover the drivers of societal change and resilience, advising Boards and Executives on how to navigate a shifting landscape and turn complexity into opportunity.</Text>
        <Text type="body" color="secondary">Over the last 20 years, I have led international teams and projects, and advised Boards, Executives and Senior Teams on tax law, geopolitical risk, strategy, market intelligence, regulatory affairs, innovation, and risk management.</Text>
        <HStack gap={3} wrap="wrap">
          <Button label="Email" variant="primary" href={EMAIL} icon={<Mail size={16} aria-hidden />} />
          <Button label="LinkedIn" variant="secondary" href={LINKEDIN} target="_blank" rel="noopener" endContent={<ExternalLink size={16} aria-hidden />} />
        </HStack>
      </VStack>
    </div>
  </Wrap>
  <Wrap className="section"><Grid columns={{minWidth: 280, max: 3, repeat: 'fit'}} gap={5}>
    {FACTS.map(([t, l]) => <Card key={t} padding={6} height="100%"><VStack gap={4}><Heading level={2} className="h3">{t}</Heading><HStack gap={2} wrap="wrap">{l.map((x) => <Token key={x} label={x} />)}</HStack></VStack></Card>)}
  </Grid></Wrap>
  <Wrap className="section" id="testimonials">
    <SectionHead eyebrow="In their words" title="Testimonials" />
    <div className="quotes">{QUOTES.map((q) => <Card key={q.name} padding={6}><Quote q={q} /></Card>)}</div>
  </Wrap>
  <ContactBand />
</>;

const Blog = () => <>
  <PageHead eyebrow="Latest thinking" title="Insights">
    <nav className="filters" aria-label="Categories">{[['all', 'All Posts'], ['insurance', 'Insurance'], ['geopolitics', 'Geopolitics']].map(([h, l]) => <a key={h} href={`#${h}`}>{l}</a>)}</nav>
  </PageHead>
  <Wrap><div className="cards">{POSTS.map((p) => <PostCard key={p.slug} post={p} level={2} />)}</div></Wrap>
  <ContactBand />
</>;

const Post = ({post}) => <>
  <article className="article">
    <VStack gap={5}>
      <Button label="All insights" variant="ghost" href="../blog.html" icon={<ArrowLeft size={16} aria-hidden />} className="back" />
      <HStack gap={3} vAlign="center" wrap="wrap"><Token size="sm" label={post.category} /><Text type="supporting" color="secondary"><time dateTime={post.iso}>{post.date}</time> · 4 min read · Updated {post.updated}</Text></HStack>
      <Heading level={1} type="display-2" className="display-2">{post.title}</Heading>
    </VStack>
    <div className="prose" dangerouslySetInnerHTML={{__html: readFileSync(`articles/${post.slug}.html`, 'utf8')}} />
    <HStack gap={2} wrap="wrap">{post.tags.map((t) => <Token key={t} label={t} />)}</HStack>
  </article>
  <ContactBand base="../" />
</>;

const Contact = () => <Wrap className="contact">
  <VStack gap={6}>
    <VStack gap={3}><Eyebrow>Get in touch</Eyebrow><Heading level={1} type="display-2" className="display-2">Contact</Heading></VStack>
    <ul className="details">
      <li><span className="icon"><MapPin size={20} aria-hidden /></span><Text type="large">Belgium</Text></li>
      <li><span className="icon"><Phone size={20} aria-hidden /></span><Link href="tel:+32456301136">+32 456 301 136</Link></li>
      <li><span className="icon"><Mail size={20} aria-hidden /></span><Link href={EMAIL}>mail@davidfrancoadvisory.com</Link></li>
      <li><span className="icon"><ExternalLink size={20} aria-hidden /></span><Link href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</Link></li>
    </ul>
  </VStack>
  <Card padding={0}><form className="form" action={EMAIL} method="post" encType="text/plain">
    <VStack gap={5}>
      <Grid columns={{minWidth: 200, max: 2, repeat: 'fit'}} gap={4}>
        <TextInput label="First name" htmlName="First name" isRequired autoComplete="given-name" value="" onChange={noop} />
        <TextInput label="Last name" htmlName="Last name" isRequired autoComplete="family-name" value="" onChange={noop} />
        <TextInput label="Email" htmlName="Email" type="email" isRequired autoComplete="email" value="" onChange={noop} />
        <TextInput label="Subject" htmlName="Subject" value="" onChange={noop} />
      </Grid>
      <TextArea label="Message" htmlName="Message" rows={6} value="" onChange={noop} />
      <Button label="Submit" type="submit" variant="primary" size="lg" />
      <Text type="supporting" color="secondary">Submit opens your email app with the message ready to send.</Text>
    </VStack>
  </form></Card>
</Wrap>;

const Shell = ({file, base, children}) => (
  <Theme theme={stoneTheme} mode="light"><div className="page">
    <a className="skip" href="#main">Skip to content</a>
    <header className="top"><Wrap className="bar">
      <a className="logo" href={`${base}index.html`}>DF ADVISORY</a>
      <button className="menu" type="button" aria-label="Menu" aria-controls="nav" aria-expanded="false"><Menu size={22} aria-hidden /></button>
      <nav id="nav" aria-label="Main">{NAV.map(([u, l]) => <a key={u} href={base + u} aria-current={u === file || (file.startsWith('post/') && u === 'blog.html') ? 'page' : undefined}>{l}</a>)}</nav>
    </Wrap></header>
    <main id="main">{children}</main>
    <footer><Wrap><Divider /><div className="foot"><Text type="supporting" color="secondary">© 2026 by David Franco.</Text><Link href={EMAIL}>mail@davidfrancoadvisory.com</Link></div></Wrap></footer>
  </div></Theme>
);

const PAGES = [
  ['index.html', 'Home', 'Strategy & Risk advice to Boards and Senior Executives. Non-Life Specialty Insurance.', <Home />],
  ['02-services.html', 'Services', 'Strategy, risk and intelligence services for Boards and Executive teams.', <Services />],
  ['about.html', 'About', 'David Franco: over 20 years across law, risk and specialty insurance, advising Boards and Executives.', <About />],
  ['blog.html', 'Insights', 'Articles by David Franco on geopolitics and insurance.', <Blog />],
  ['05-contact.html', 'Contact', 'Contact David Franco Advisory in Belgium by phone, email or LinkedIn.', <Contact />],
  ...POSTS.map((p) => [`post/${p.slug}.html`, p.title, p.summary, <Post post={p} />]),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export const render = (version) => PAGES.map(([file, title, description, body]) => {
  const base = file.includes('/') ? '../' : '';
  return [file, `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | David Franco Advisory</title>
  <meta name="description" content="${esc(description)}">
  <!-- Mockup: keeps search engines away. Remove when the real domain is linked. -->
  <meta name="robots" content="noindex">
  <link rel="stylesheet" href="${base}assets/style.css?v=${version}">
  <script>document.documentElement.classList.add('js')</script>
  <script src="${base}assets/site.js?v=${version}" defer></script>
</head>
<body>
${renderToStaticMarkup(<Shell file={file} base={base}>{body}</Shell>)
  // Without React running, the browser has to enforce required fields
  .replaceAll('aria-required="true"', 'required aria-required="true"')}
</body>
</html>
`];
});
