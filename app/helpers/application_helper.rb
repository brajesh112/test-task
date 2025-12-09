module ApplicationHelper
  def show_errors(resource, field)
    message = ''
    if resource.errors[field].any?
      message = resource.errors[field].join(',')
    end
    return message
  end
end
