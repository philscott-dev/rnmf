# remote

react native remote app

## remote template setup

1. npx create-react-native-library@latest <dir_name>
    ✔ What is the name of the npm package? <package name>
    ✔ What is the description for the package? <your description>
    ✔ What is the name of package author? <you>
    ✔ What is the email address for the package author? <you@email.com>
    ✔ What is the URL for the package author? <n/a>
    ✔ What is the URL for the repository? <package repo>
    ? What type of library do you want to develop? › JavaScript library

2. yarn -D @types/react-native @rnx-kit/align-deps
3. publishConfig: set to correct registry (not default npm)
4. reference rnx

## Usage


```js
import { multiply } from 'remote';

// ...

const result = await multiply(3, 7);
```


## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
