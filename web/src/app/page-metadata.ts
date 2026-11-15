import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const publicOrigin: string | null = 'https://demo-veluna.fmejiadev.com';

@Injectable()
export class PageMetadata extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state);
    let route = state.root;
    while (route.firstChild) route = route.firstChild;
    const description = route.data['description'] as string;
    if (title) {
      this.title.setTitle(title);
      this.meta.updateTag({ property: 'og:title', content: title });
    }
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: publicOrigin ? `${publicOrigin}/og/veluna-dental-demo.jpg` : '/og/veluna-dental-demo.jpg' });

    const canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (publicOrigin && !route.data['private']) {
      const url = `${publicOrigin}${state.url.split(/[?#]/)[0]}`;
      const link = canonical ?? this.document.createElement('link');
      link.rel = 'canonical';
      link.href = url;
      if (!canonical) this.document.head.appendChild(link);
      this.meta.updateTag({ property: 'og:url', content: url });
    } else {
      canonical?.remove();
      this.meta.removeTag("property='og:url'");
    }
  }
}
