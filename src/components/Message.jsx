function Message({ title, children, actions, isError = false }) {
  return (
    <section className="message" role={isError ? 'alert' : undefined}>
      <h1>{title}</h1>
      <p>{children}</p>
      {actions && <div className="message__actions">{actions}</div>}
    </section>
  )
}

export default Message
