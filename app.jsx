import { createInertiaApp } from '@inertiajs/react'

createInertiaApp()


createInertiaApp({
    strictMode: true,
    // ...
})


createInertiaApp({
    pages: './AppPages',
    // ...
})


createInertiaApp({
    pages: {
        path: './Pages',
        extension: '.tsx',
        lazy: true,
        transform: (name, page) => name.replace('/', '-'),
    },
})