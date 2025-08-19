module.exports = {
  moduleFileExtensions: ['js', 'json', 'vue'],
  transform: {
    '^.+\\.vue$': 'vue-jest',  // ← IMPORTANTE: não use "vue3-jest" aqui!
    '^.+\\.js$': 'babel-jest'
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  testEnvironment: 'jsdom'
}
module.exports = {
  transform: {
    '^@.+\\.js$': 'babel-jest'
  }
}
