import BrandX from 'https://deno.land/x/tabler_icons_tsx@0.0.7/tsx/brand-x.tsx';
import BrandLinkedin from 'https://deno.land/x/tabler_icons_tsx@0.0.7/tsx/brand-linkedin.tsx';
import BrandInstagram from 'https://deno.land/x/tabler_icons_tsx@0.0.7/tsx/brand-instagram.tsx';
import BrandThreads from 'https://deno.land/x/tabler_icons_tsx@0.0.7/tsx/brand-threads.tsx';
import BrandGithub from 'https://deno.land/x/tabler_icons_tsx@0.0.7/tsx/brand-github.tsx';

export default function NavigationBar(props: {
  active: string;
  class?: string;
}) {
  const items = [
    {
      name: 'Showcase',
      href: '/showcase',
    },
    {
      name: 'Blog',
      href: '/blog/introduction',
    },
  ];
  const isHome = props.active == '/';
  return (
    <nav class={'flex ' + props.class ?? ''}>
      <ul class="flex justify-center items-center gap-4 mx-4 my-6 flex-wrap">
        {items.map((item) => (
          <li>
            <a
              href={item.href}
              class={`p-2 ${
                isHome ? 'text-green-900' : 'text-gray-600'
              } hover:underline ${
                props.active == item.href ? 'font-bold' : ''
              }`}
            >
              {item.name}
            </a>
          </li>
        ))}

        <li class="flex items-center">
          <a
            href="https://x.com/thorwebdev"
            class="hover:text-thor-neon inline-block"
          >
            <BrandX />
          </a>
        </li>
        <li class="flex items-center">
          <a
            href="https://www.linkedin.com/in/thorwebdev/"
            class="hover:text-thor-neon inline-block"
          >
            <BrandLinkedin />
          </a>
        </li>
        <li class="flex items-center">
          <a
            href="https://www.instagram.com/thorwebdev/"
            class="hover:text-thor-neon inline-block"
          >
            <BrandInstagram />
          </a>
        </li>
        <li class="flex items-center">
          <a
            href="https://www.threads.com/@thorwebdev"
            class="hover:text-thor-neon inline-block"
          >
            <BrandThreads />
          </a>
        </li>
        <li class="flex items-center">
          <a
            href="https://github.com/thorwebdev"
            class="hover:text-thor-neon inline-block"
          >
            <BrandGithub />
          </a>
        </li>
      </ul>
    </nav>
  );
}
