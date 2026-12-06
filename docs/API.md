# API

Базовый путь: `/api`. Аутентификация — cookie-сессия Sanctum (SPA). Для изменяющих запросов нужен CSRF: сначала `GET /sanctum/csrf-cookie`, затем заголовок `X-XSRF-TOKEN` (фронтенд делает это автоматически в `src/lib/api.ts`).

Ошибки: `422 {message, errors}`, `401 {message}`, `403 {message}`, `404 {message}`.

## Авторизация
| Метод | Путь | Тело | Описание |
| --- | --- | --- | --- |
| POST | `/auth/register` | `name, email, password, password_confirmation, invitation` | регистрация по приглашению |
| POST | `/auth/login` | `email, password, remember?` | вход, троттлинг 5 попыток/мин на email+IP |
| POST | `/auth/logout` | — | выход |
| GET | `/auth/me` | — | текущий пользователь |
| POST | `/auth/forgot-password` | `email` | письмо со ссылкой (ответ не раскрывает наличие аккаунта) |
| POST | `/auth/reset-password` | `token, email, password, password_confirmation` | сброс пароля |

## Прогресс и синхронизация
| Метод | Путь | Описание |
| --- | --- | --- |
| GET | `/progress` | полный снимок прогресса для гидратации |
| POST | `/progress/import` | однократный импорт localStorage `{payload}` |
| POST | `/sync/push` | `{operations: [{client_id, type, payload}]}` |
| GET | `/sync/pull` | тот же снимок, что `/progress` |
| GET | `/catalog/version` | контрольная сумма каталога |

Типы операций `sync/push`: `lesson.complete`, `quiz.submit`, `exercise.hint`, `exercise.submit`, `project.stage`, `project.notes`, `review.answer`, `note.save`, `favorite.toggle`, `lesson.position`, `onboarding.diagnostic`, `onboarding.complete`, `settings.update`, `profile.update`.

## Обучение
| Метод | Путь | Тело |
| --- | --- | --- |
| POST | `/lessons/{lesson}/complete` | — |
| POST | `/lessons/{lesson}/quiz` | `{answers: {questionId: optionIndex}}` |
| POST | `/exercises/{exercise}/hint` | `{hintIndex}` |
| POST | `/exercises/{exercise}/submit` | `{code: {html, css, js}, results: [{id, passed, message?}]}` |
| POST | `/reviews/{lesson}/answer` | `{result: again|hard|good}` |
| POST | `/projects/{project}/stages/{stage}/complete` | — |
| PUT | `/projects/{project}/notes` | `{notes}` |
| POST | `/onboarding/diagnostic` | `{tech, score}` |
| POST | `/onboarding/complete` | `{goal}` |
| GET | `/achievements` | — |

## Профиль и администрирование
| Метод | Путь | Права |
| --- | --- | --- |
| PATCH | `/profile` | пользователь |
| PATCH | `/settings` | пользователь |
| GET/POST | `/invitations` | только admin |
| DELETE | `/invitations/{invitation}` | только admin |

## Пример: отправка результатов упражнения

```json
POST /api/exercises/html-ex-card/submit
{
  "code": { "html": "<article>…</article>", "css": "", "js": "" },
  "results": [
    { "id": "t1", "passed": true },
    { "id": "t2", "passed": true }
  ]
}
```

Сервер отклонит набор, если `id` не совпадают с каталогом. XP начисляется один раз за первое успешное решение, с коэффициентом 0.85/0.7/0.5 при 1/2/3+ открытых подсказках.
