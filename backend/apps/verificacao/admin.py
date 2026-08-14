from django.contrib import admin

from .models import CodigoVerificacao


@admin.register(CodigoVerificacao)
class CodigoVerificacaoAdmin(admin.ModelAdmin):
    list_display = ('user', 'codigo', 'criado_em', 'expira_em', 'usado')
    list_filter = ('usado',)
    search_fields = ('user__email', 'codigo')
