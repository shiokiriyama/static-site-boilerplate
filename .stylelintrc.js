module.exports = {
  plugins: ['stylelint-scss'],
  extends: ['stylelint-config-standard', 'stylelint-config-recess-order'],
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'function',
          'return',
          'if',
          'for',
          'each',
          'include',
          'mixin',
          'content'
        ]
      }
    ],
    'color-hex-case': ['lower'],
    'color-named': 'never',
    'comment-empty-line-before': [
      'never',
      {
        except: ['first-nested'],
        ignore: ['stylelint-commands']
      }
    ]
  }
}
