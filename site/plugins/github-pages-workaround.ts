import {type Plugin, type ResolvedConfig} from 'vite';
import path from 'node:path'
import fs from 'node:fs'

export function githubPagesWorkaround(): Plugin {
    // This is a workaround to trick github pages to allow an SPA app like this to exist
    // By adding a 404.html page whenever
    let config: ResolvedConfig;
    return {
        name: "github-pages-workaround",
        apply: 'build',
        enforce: 'post',

        configResolved(resolvedConfig) {
            config = resolvedConfig;
        },

        async closeBundle(){
            const distPath = path.resolve(config.root, config.build.outDir);
            fs.copyFileSync(distPath+"/index.html", distPath+"/404.html");
        }
    }
}