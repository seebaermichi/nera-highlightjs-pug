import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect, beforeAll } from 'vitest'
import hljs from 'highlight.js'
import pug from '../src/languages/pug.js'

const markupDir = path.join(import.meta.dirname, 'markup/pug')

hljs.registerLanguage('pug', pug)

// Generic patterns (a word at line start, `(…)`) carry no relevance, and
// `.class`, `#id` and attribute names only 1 each, so other languages and
// prose must not be detected as Pug. GML and Stylus sit closest to those
// weights (`.member`, `name(` in GML; `.class` lines in Stylus).
const notPug = {
    prose: `This is a paragraph of plain text.
It spans several lines, and some of them
start with words like if, each or block.`,
    javascript: `import fs from 'fs'

export function read(file) {
    const text = fs.readFileSync(file, 'utf-8')
    if (text.length > 0) {
        return text.split('\\n')
    }
    return []
}`,
    html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Page</title>
  </head>
  <body class="home">
    <p>Hello <em>world</em></p>
  </body>
</html>`,
    css: `.container {
  display: grid;
  gap: 1rem;
}
#main a:hover {
  color: red;
}`,
    yaml: `name: Nera
folders:
  plugins: ./plugins
lang: en`,
    markdown: `# Heading

Some *emphasis* and a [link](https://example.com).

- one
- two`,
    python: `def greet(name):
    if name:
        print(f"Hello {name}")
    else:
        print("Hello")`,
    ruby: `class Greeter
  def greet
    puts "Hello #{@name}, it is #{Time.now.year}"
  end
end`,
    coffeescript: `greet = (name) ->
  console.log "Hello #{name}"
for item in list
  greet item.title`,
    haml: `%section.container
  %h1= post.title
  %p
    = post.body`,
    gml: `function scr_move(spd) {
    var dir = point_direction(x, y, mouse_x, mouse_y);
    x += lengthdir_x(spd, dir);
    y += lengthdir_y(spd, dir);
    if (place_meeting(x, y, obj_wall)) {
        instance_destroy();
    }
    global.score = other.points + self.bonus;
}`,
    stylus: `.nav
  display flex
  .item
    color red
    &:hover
      color blue
#main
  width 100%`,
}

describe('highlightAuto', () => {
    // The first highlightAuto call compiles every registered language (~3-5 s
    // cold), which would otherwise count against the first test's timeout.
    beforeAll(() => {
        hljs.highlightAuto('warm up')
    }, 30_000)

    it.each(Object.entries(notPug))('does not choose Pug for %s', (name, code) => {
        expect(hljs.highlightAuto(code).language).not.toBe('pug')
    })

    // Best effort: whole templates with `extends`, `include`, `mixin` or
    // `each`, and components rich in classes and attributes, are detected;
    // short snippets often are not, and need their language named (as a
    // ```pug fence does). Every fixture listed is detected on both
    // highlight.js 11.12.0 and 11.13.0 (whose GML scores `.member` and
    // `name(`).
    it.each([
        'theme-layouts-layout',
        'theme-mixins-header',
        'theme-mixins-footer',
        'theme-mixins-section',
        'theme-pages-default',
        'theme-pages-home',
        'theme-pages-blog-detail',
        'theme-pages-tags',
        'theme-components-about-me',
        'theme-components-blog',
        'theme-components-contact',
        'theme-components-courses',
        'theme-components-intro',
        'theme-components-references',
        'theme-components-services',
        'nera-js-org-canonical-links-seo-0',
        'nera-js-org-custom-navigation-0',
        'nera-js-org-prev-next-pagination-0',
        'nera-js-org-tag-your-content-0',
        'nera-js-org-tag-your-content-1',
        'nera-js-org-tag-your-content-2',
        'nera-js-org-write-a-local-plugin-0',
    ])('chooses Pug for %s', (name) => {
        const code = fs.readFileSync(path.join(markupDir, `${name}.txt`), 'utf-8')
        expect(hljs.highlightAuto(code).language).toBe('pug')
    })
})
